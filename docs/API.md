# 📋 API Documentation

Complete REST API reference for the Smart Video Learning Tool.

## Base URL

```
http://localhost:3000/api
```

## Authentication

Currently no authentication required (public API with rate limiting).

---

## Endpoints

### 1. Health Check

Check if the API is running and healthy.

**Endpoint:** `GET /api/health`

**Request:**
```bash
curl http://localhost:3000/api/health
```

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2026-02-06T10:30:00.000Z",
  "version": "1.0.0"
}
```

**Status Codes:**
- `200 OK` - Service is healthy

---

### 2. Process Video

Process a YouTube video and generate learning materials.

**Endpoint:** `POST /api/process`

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "videoUrl": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
}
```

**Request Example:**
```bash
curl -X POST http://localhost:3000/api/process \
  -H "Content-Type: application/json" \
  -d '{
    "videoUrl": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  }'
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "videoId": "dQw4w9WgXcQ",
    "videoUrl": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "title": "Introduction to Machine Learning",
    "summary": "This video provides a comprehensive introduction to machine learning...",
    "keyPoints": [
      "Machine learning is a subset of artificial intelligence",
      "Supervised learning uses labeled data for training",
      "Neural networks mimic biological neural structures",
      "Deep learning uses multiple layers for complex patterns",
      "Common applications include image recognition and NLP",
      "Data quality is crucial for model performance"
    ],
    "quiz": [
      {
        "id": 1,
        "question": "What is machine learning primarily used for?",
        "options": [
          "Pattern recognition from data",
          "Manual data entry",
          "Hardware optimization",
          "Network security"
        ],
        "correctAnswer": "A",
        "explanation": "Machine learning focuses on creating algorithms that can learn patterns from data."
      },
      {
        "id": 2,
        "question": "Which type of learning uses labeled training data?",
        "options": [
          "Unsupervised learning",
          "Supervised learning",
          "Reinforcement learning",
          "Transfer learning"
        ],
        "correctAnswer": "B",
        "explanation": "Supervised learning requires labeled examples to train models."
      }
      // ... 8 more questions (total 10)
    ],
    "metadata": {
      "transcriptLength": 5432,
      "processingTime": 8742,
      "generatedAt": "2026-02-06T10:30:15.123Z"
    }
  },
  "cached": false
}
```

**Error Responses:**

**400 Bad Request** - Invalid input
```json
{
  "success": false,
  "error": "Invalid YouTube URL format. Please provide a valid YouTube video link."
}
```

**404 Not Found** - No transcript available
```json
{
  "success": false,
  "error": "No transcript available for this video. Please try a video with captions/subtitles enabled."
}
```

**429 Too Many Requests** - Rate limit exceeded
```json
{
  "success": false,
  "error": "Too many requests. Please try again later."
}
```

**500 Internal Server Error** - Server error
```json
{
  "success": false,
  "error": "An unexpected error occurred. Please try again."
}
```

---

## Data Models

### Video Processing Response

| Field | Type | Description |
|-------|------|-------------|
| `success` | boolean | Indicates if request was successful |
| `data` | object | Contains all generated learning materials |
| `cached` | boolean | Whether result was returned from cache |

### Data Object

| Field | Type | Description |
|-------|------|-------------|
| `videoId` | string | YouTube video ID |
| `videoUrl` | string | Original video URL |
| `title` | string | AI-generated title for the content |
| `summary` | string | Concise summary (2-3 paragraphs) |
| `keyPoints` | array[string] | 6-10 key learning points |
| `quiz` | array[object] | Exactly 10 quiz questions |
| `metadata` | object | Processing statistics |

### Quiz Question Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | number | Question number (1-10) |
| `question` | string | Question text |
| `options` | array[string] | 4 answer options |
| `correctAnswer` | string | Correct option (A, B, C, or D) |
| `explanation` | string | Why the answer is correct |

### Metadata Object

| Field | Type | Description |
|-------|------|-------------|
| `transcriptLength` | number | Length of transcript in characters |
| `processingTime` | number | Time taken to process (milliseconds) |
| `generatedAt` | string | ISO 8601 timestamp |

---

## Rate Limiting

### Limits

- **Window**: 15 minutes (900,000 ms)
- **Max Requests**: 100 per IP address
- **Reset**: Sliding window (resets continuously)

### Rate Limit Headers

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1675684200
```

### Handling Rate Limits

When rate limit is exceeded, wait for the reset time before making new requests.

```javascript
// JavaScript example
const response = await fetch('/api/process', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ videoUrl })
});

if (response.status === 429) {
  const resetTime = response.headers.get('X-RateLimit-Reset');
  const waitTime = resetTime - Date.now() / 1000;
  console.log(`Rate limited. Retry in ${waitTime} seconds`);
}
```

---

## Caching

### Cache Strategy

- **Type**: In-memory cache (NodeCache)
- **TTL**: 1 hour (3600 seconds)
- **Key**: Video ID
- **Invalidation**: Automatic (TTL-based)

### Cache Behavior

1. First request for a video → Process and cache
2. Subsequent requests within 1 hour → Return cached data
3. After 1 hour → Re-process and update cache

### Cache Indicator

The `cached` field in the response indicates cache status:

```json
{
  "success": true,
  "data": { ... },
  "cached": true  // ← Returned from cache
}
```

---

## Error Handling

### Error Response Format

All errors follow a consistent structure:

```json
{
  "success": false,
  "error": "Human-readable error message"
}
```

### Common Error Scenarios

| Scenario | Status Code | Error Message |
|----------|-------------|---------------|
| Missing URL | 400 | "Video URL is required" |
| Invalid URL format | 400 | "Invalid YouTube URL format..." |
| No transcript | 404 | "No transcript available..." |
| API key missing | 500 | "Server configuration error..." |
| Rate limit hit | 429 | "Too many requests..." |
| Network error | 500 | "An unexpected error occurred..." |

---

## Code Examples

### JavaScript (Fetch)

```javascript
async function processVideo(videoUrl) {
  try {
    const response = await fetch('http://localhost:3000/api/process', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ videoUrl })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Processing failed');
    }

    console.log('Summary:', result.data.summary);
    console.log('Key Points:', result.data.keyPoints);
    console.log('Quiz:', result.data.quiz);

    return result.data;

  } catch (error) {
    console.error('Error:', error.message);
    throw error;
  }
}

// Usage
processVideo('https://www.youtube.com/watch?v=VIDEO_ID')
  .then(data => console.log('Success!', data))
  .catch(err => console.error('Failed:', err));
```

### Python (Requests)

```python
import requests
import json

def process_video(video_url):
    url = 'http://localhost:3000/api/process'
    headers = {'Content-Type': 'application/json'}
    data = {'videoUrl': video_url}
    
    try:
        response = requests.post(url, headers=headers, json=data)
        result = response.json()
        
        if response.status_code == 200 and result['success']:
            print('Summary:', result['data']['summary'])
            print('Key Points:', result['data']['keyPoints'])
            print('Quiz:', result['data']['quiz'])
            return result['data']
        else:
            raise Exception(result.get('error', 'Processing failed'))
            
    except Exception as e:
        print(f'Error: {e}')
        raise

# Usage
video_url = 'https://www.youtube.com/watch?v=VIDEO_ID'
data = process_video(video_url)
```

### cURL

```bash
# Process a video
curl -X POST http://localhost:3000/api/process \
  -H "Content-Type: application/json" \
  -d '{"videoUrl":"https://www.youtube.com/watch?v=VIDEO_ID"}' \
  | jq '.'

# Health check
curl http://localhost:3000/api/health | jq '.'
```

---

## Performance

### Typical Response Times

| Operation | Time (first request) | Time (cached) |
|-----------|---------------------|---------------|
| Transcript fetch | 2-3 seconds | - |
| AI processing | 5-8 seconds | - |
| Total (uncached) | 8-12 seconds | - |
| Total (cached) | - | 0.1-0.3 seconds |

### Optimization Tips

1. **Use caching**: Don't re-process the same video within 1 hour
2. **Shorter videos**: 10-30 minute videos process faster
3. **Parallel requests**: Can process multiple videos simultaneously
4. **Rate limits**: Stay within limits to avoid delays

---

## Best Practices

### 1. Error Handling

Always handle errors gracefully:

```javascript
try {
  const result = await processVideo(url);
  // Handle success
} catch (error) {
  // Show user-friendly error message
  alert('Failed to process video: ' + error.message);
}
```

### 2. Loading States

Show loading indicators during processing:

```javascript
showLoadingSpinner();
const result = await processVideo(url);
hideLoadingSpinner();
```

### 3. Validation

Validate URLs before sending:

```javascript
function isValidYouTubeUrl(url) {
  return /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/.test(url);
}
```

### 4. Rate Limit Handling

Implement exponential backoff:

```javascript
async function processWithRetry(url, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await processVideo(url);
    } catch (error) {
      if (error.status === 429 && i < maxRetries - 1) {
        await sleep(Math.pow(2, i) * 1000); // Exponential backoff
        continue;
      }
      throw error;
    }
  }
}
```

---

## API Versioning

Current version: **v1.0.0**

Future versions will be indicated in the URL:
- v1: `/api/process`
- v2: `/v2/api/process` (future)

---

## Support & Feedback

For API issues or questions:
1. Check the troubleshooting section
2. Review error messages
3. Ensure your OpenAI API key is valid
4. Verify network connectivity

---

**Last Updated**: February 6, 2026
