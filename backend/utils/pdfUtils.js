const pdfParse = require('pdf-parse');
const fs = require('fs');

/**
 * Extract text from PDF file with page information
 */
exports.extractPDFText = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    
    // Get actual page count from PDF metadata
    const totalPages = data.numpages;
    
    // Split text by approximate characters per page
    // Average PDF page has ~3000-4000 characters
    const pages = [];
    const charsPerPage = Math.floor(data.text.length / totalPages);
    
    for (let i = 0; i < totalPages; i++) {
      const startIdx = i * charsPerPage;
      const endIdx = (i === totalPages - 1) ? data.text.length : (i + 1) * charsPerPage;
      
      pages.push({
        pageNumber: i + 1,
        text: data.text.substring(startIdx, endIdx)
      });
    }
    
    return {
      fullText: data.text,
      pages: pages,
      totalPages: totalPages
    };
  } catch (error) {
    console.error('PDF extraction error:', error);
    throw error;
  }
};

/**
 * Search for answer in PDF text based on keywords from question
 */
exports.searchPDFContent = (question, pdfData) => {
  try {
    // Extract keywords from question - focusing on main keywords
    const keywords = extractKeywords(question);
    
    if (keywords.length === 0) {
      return {
        found: false,
        answer: 'Could not extract keywords from your question. Please try rephrasing it.',
        pageNumber: null
      };
    }
    
    // Search through pages for matching content
    let bestMatch = null;
    let bestScore = 0;
    
    pdfData.pages.forEach((page) => {
      const score = calculateRelevanceScore(keywords, page.text);
      
      if (score > bestScore) {
        bestScore = score;
        bestMatch = {
          pageNumber: page.pageNumber,
          text: page.text
        };
      }
    });
    
    // Stricter threshold - require meaningful keyword presence (0.25 instead of 0.15)
    // This filters out irrelevant questions like "what is my name" if "name" isn't in PDF
    if (bestScore < 0.25 || !bestMatch) {
      return {
        found: false,
        answer: 'This information is not available in the selected PDF. Please try asking about content that exists in the document.',
        pageNumber: null
      };
    }
    
    // Extract relevant sentences from the best match
    const relevantSentences = extractRelevantSentences(bestMatch.text, keywords);
    
    return {
      found: true,
      answer: relevantSentences || bestMatch.text.substring(0, 500),
      pageNumber: bestMatch.pageNumber,
      score: bestScore
    };
  } catch (error) {
    console.error('Search error:', error);
    return {
      found: false,
      answer: 'Error searching PDF content.',
      pageNumber: null
    };
  }
};

/**
 * Extract keywords from a question - Focus on meaningful phrases and keywords
 * For "what is my name" → extracts ["my name", "name"]
 * For "who is the author" → extracts ["author"]
 */
function extractKeywords(question) {
  const stopWords = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
    'of', 'with', 'by', 'from', 'is', 'are', 'was', 'were', 'be', 'been',
    'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
    'should', 'could', 'may', 'might', 'must', 'can', 'this', 'that',
    'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they',
    'what', 'which', 'why', 'where', 'when', 'how', 'who', 'whom', 'whose',
    'tell', 'show', 'give', 'explain', 'describe', 'find', 'define',
    'am', 'pm', 'as', 'if', 'so', 'because', 'then', 'than', 'also', 'just',
    'about', 'all', 'any', 'each', 'every', 'few', 'more', 'most',
    'some', 'such', 'no', 'not', 'up', 'down', 'out', 'over', 'under',
    'me', 'him', 'us', 'them', 'does', 'do'
  ]);

  const possessiveWords = new Set(['my', 'your', 'his', 'her', 'their', 'our', 'its']);

  const cleanQuestion = question
    .toLowerCase()
    .replace(/[?.,!;:\-]/g, ' ')
    .trim();

  const words = cleanQuestion.split(/\s+/).filter(w => w.length > 0);
  const keywords = [];

  // Extract 2-3 word phrases (like "my name", "contact number", "author of book")
  for (let i = 0; i < words.length; i++) {
    // Look for possessive + noun patterns ("my name", "your number", etc.)
    if (possessiveWords.has(words[i]) && i + 1 < words.length) {
      const nextWord = words[i + 1];
      if (!stopWords.has(nextWord) && nextWord.length > 2) {
        // Extract phrase like "my name"
        keywords.push(nextWord); // Add main keyword
        
        // Also check for 3-word phrases like "my contact number"
        if (i + 2 < words.length) {
          const thirdWord = words[i + 2];
          if (!stopWords.has(thirdWord) && thirdWord.length > 2) {
            keywords.push(`${nextWord} ${thirdWord}`); // "contact number"
          }
        }
      }
    }
    
    // Extract single important words (non-stop words, length > 2)
    if (!stopWords.has(words[i]) && !possessiveWords.has(words[i]) && words[i].length > 2) {
      keywords.push(words[i]);
    }
  }

  // Remove duplicates and limit to top 5
  return [...new Set(keywords)].slice(0, 5);
}


/**
 * Calculate relevance score based on keyword matching
 * More strict - requires meaningful keyword presence
 * Supports both phrase-based and single-word keywords
 */
function calculateRelevanceScore(keywords, text) {
  if (!text || keywords.length === 0) return 0;

  const textLower = text.toLowerCase();
  let totalMatches = 0;
  let keywordsMatched = 0;

  // Match each keyword (can be phrase or single word)
  keywords.forEach(keyword => {
    // Escape special regex characters in phrase
    const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    
    // For phrases, look for exact phrase match or individual words
    if (keyword.includes(' ')) {
      // Phrase matching: "my name" or "contact number"
      const phraseRegex = new RegExp(`\\b${escapedKeyword}\\b`, 'gi');
      const phraseMatches = text.match(phraseRegex);
      
      if (phraseMatches) {
        keywordsMatched++;
        totalMatches += phraseMatches.length * 2; // Weight phrase matches higher
      } else {
        // If phrase not found, try matching individual words in phrase
        const phraseWords = keyword.split(' ');
        let phraseWordMatches = 0;
        
        phraseWords.forEach(word => {
          if (word.length > 2) {
            const wordRegex = new RegExp(`\\b${word}\\b`, 'gi');
            const matches = text.match(wordRegex);
            if (matches) {
              phraseWordMatches += matches.length;
            }
          }
        });
        
        if (phraseWordMatches > 0) {
          keywordsMatched++;
          totalMatches += phraseWordMatches;
        }
      }
    } else {
      // Single word matching
      const regex = new RegExp(`\\b${escapedKeyword}\\b`, 'gi');
      const matches = text.match(regex);
      
      if (matches) {
        keywordsMatched++;
        totalMatches += matches.length;
      }
    }
  });

  // No keywords found = no match
  if (keywordsMatched === 0) {
    return 0;
  }

  // Calculate score with higher weight on keyword presence
  const keywordPresenceScore = keywordsMatched / keywords.length; // 0-1
  const frequencyScore = Math.min(totalMatches / (keywords.length * 3), 1); // 0-1

  // 70% weight on finding keywords, 30% on frequency
  const score = (keywordPresenceScore * 0.7) + (frequencyScore * 0.3);

  return score;
}

/**
 * Extract most relevant sentences from text
 */
function extractRelevantSentences(text, keywords) {
  // Split text into sentences
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
  
  if (sentences.length === 0) return text.substring(0, 500);
  
  // Score each sentence
  const scoredSentences = sentences
    .map(sentence => ({
      text: sentence.trim(),
      score: calculateRelevanceScore(keywords, sentence)
    }))
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3); // Take top 3 sentences
  
  if (scoredSentences.length === 0) {
    return text.substring(0, 500);
  }
  
  return scoredSentences.map(s => s.text).join(' ');
}

/**
 * Format answer with page reference
 */
exports.formatAnswerWithReference = (answer, pageNumber, fileName) => {
  if (!answer.found) {
    return `❌ ${answer.answer}`;
  }
  
  return `✅ ${answer.answer}\n\n📄 Reference: ${fileName} (Page ${answer.pageNumber})`;
};
