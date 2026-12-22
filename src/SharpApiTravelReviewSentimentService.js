const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');

const SUNSET_DATE = '2027-06-16';
let deprecationWarned = false;

function warnDeprecated() {
  if (deprecationWarned) return;
  deprecationWarned = true;
  console.warn(`[${name}] This SharpAPI endpoint is deprecated and stops working on ${SUNSET_DATE}.`);
}

/**
 * Service for analyzing travel review sentiment using SharpAPI.com
 */
class SharpApiTravelReviewSentimentService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiTravelReviewSentimentService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Parses the Travel/Hospitality product review and provides its sentiment (POSITIVE/NEGATIVE/NEUTRAL)
   * with a score between 0-100%. Great for sentiment report processing for any online store.
   *
   * @param {string} text
   * @returns {Promise<string>} - The status URL.
   * @deprecated The endpoint stops working on 2027-06-16.
   */
  async travelReviewSentiment(text) {
    warnDeprecated();
    const data = { content: text };
    const response = await this.makeRequest('POST', '/tth/review_sentiment', data);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiTravelReviewSentimentService };