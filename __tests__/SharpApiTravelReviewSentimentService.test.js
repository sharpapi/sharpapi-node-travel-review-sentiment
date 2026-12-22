const { version } = require('../package.json');

const statusUrl = 'https://sharpapi.com/api/v1/tth/review_sentiment/job/status/abc';

function freshService() {
  let SharpApiTravelReviewSentimentService;
  jest.isolateModules(() => {
    ({ SharpApiTravelReviewSentimentService } = require('../src'));
  });
  const service = new SharpApiTravelReviewSentimentService('test-api-key');
  const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue({ data: { status_url: statusUrl } });
  return { service, makeRequest };
}

describe('SharpApiTravelReviewSentimentService', () => {
  let warn;

  beforeEach(() => {
    warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    warn.mockRestore();
  });

  test('posts the review to /tth/review_sentiment and returns the status URL', async () => {
    const { service, makeRequest } = freshService();

    const result = await service.travelReviewSentiment('Amazing hotel, friendly staff.');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/tth/review_sentiment', { content: 'Amazing hotel, friendly staff.' });
    expect(result).toBe(statusUrl);
  });

  test('warns once that the endpoint stops working on 2027-06-16', async () => {
    const { service } = freshService();

    await service.travelReviewSentiment('Amazing hotel, friendly staff.');
    await service.travelReviewSentiment('Amazing hotel, friendly staff.');

    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain('2027-06-16');
  });

  test('sends the package version in the User-Agent', () => {
    const { service } = freshService();

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-travel-review-sentiment/${version}`);
  });
});
