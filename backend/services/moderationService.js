const axios = require('axios');

class ModerationService {
  constructor() {
    this.apiKey = process.env.MODERATION_API_KEY;
    this.apiUrl = process.env.MODERATION_API_URL;
    
    // Fallback to basic keyword filtering if no external API
    this.basicFilters = {
      blockedKeywords: [
        'minor', 'child', 'underage', 'teen', 'kid',
        'rape', 'assault', 'violence', 'harm',
        'illegal', 'drug', 'weapon'
      ],
      warningKeywords: [
        'sex', 'sexual', 'intimate', 'nude', 'naked'
      ]
    };
  }

  async moderateContent(content, explicitness = 0) {
    try {
      // If we have an external moderation API, use it
      if (this.apiKey && this.apiUrl) {
        return await this.externalModeration(content, explicitness);
      }
      
      // Otherwise, use basic keyword filtering
      return this.basicModeration(content, explicitness);
    } catch (error) {
      console.error('Moderation error:', error);
      // Fallback to basic moderation on error
      return this.basicModeration(content, explicitness);
    }
  }

  async externalModeration(content, explicitness) {
    try {
      const response = await axios.post(this.apiUrl, {
        input: content,
        model: "text-moderation-latest"
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 10000
      });

      const results = response.data.results[0];
      const isBlocked = results.flagged;

      if (isBlocked) {
        return {
          blocked: true,
          reason: 'Content violates community guidelines',
          alternatives: this.getAlternatives(explicitness),
          confidence: Math.max(...Object.values(results.categories).map(cat => cat.score))
        };
      }

      return {
        blocked: false,
        warning: this.getWarningIfNeeded(content, explicitness),
        confidence: 0
      };

    } catch (error) {
      console.error('External moderation API error:', error);
      throw error;
    }
  }

  basicModeration(content, explicitness) {
    const lowerContent = content.toLowerCase();
    
    // Check for blocked keywords
    for (const keyword of this.basicFilters.blockedKeywords) {
      if (lowerContent.includes(keyword)) {
        return {
          blocked: true,
          reason: 'Content contains inappropriate material',
          alternatives: this.getAlternatives(explicitness),
          confidence: 0.9
        };
      }
    }

    // Check for warning keywords
    let warning = null;
    for (const keyword of this.basicFilters.warningKeywords) {
      if (lowerContent.includes(keyword) && explicitness < 25) {
        warning = 'Content may be inappropriate for current settings';
        break;
      }
    }

    return {
      blocked: false,
      warning,
      confidence: 0
    };
  }

  getAlternatives(explicitness) {
    const alternatives = {
      0: [
        "Let's talk about your day instead",
        "How about we discuss your interests?",
        "Would you like to share something about yourself?"
      ],
      25: [
        "Let's keep things romantic but tasteful",
        "How about some sweet conversation instead?",
        "Let's focus on emotional connection"
      ],
      50: [
        "Let's keep things passionate but respectful",
        "How about we explore romantic feelings?",
        "Let's maintain intimate but appropriate boundaries"
      ]
    };

    const level = Math.floor(explicitness / 25) * 25;
    return alternatives[level] || alternatives[0];
  }

  getWarningIfNeeded(content, explicitness) {
    if (explicitness < 25) {
      const lowerContent = content.toLowerCase();
      for (const keyword of this.basicFilters.warningKeywords) {
        if (lowerContent.includes(keyword)) {
          return 'Content may be more explicit than your current settings allow';
        }
      }
    }
    return null;
  }
}

const moderationService = new ModerationService();

async function moderateContent(content, explicitness = 0) {
  return await moderationService.moderateContent(content, explicitness);
}

module.exports = {
  moderateContent,
  moderationService
};
