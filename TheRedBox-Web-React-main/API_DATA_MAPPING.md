# API Data Mapping & Debugging Guide

## API Response Structure
Your backend returns data in this structure:
```json
{
  "success": true,
  "message": "Public menu fetched successfully",
  "data": {
    "results": [
      {
        "id": "uuid",
        "name": "Item Name",
        "description": "Description",
        "category": "Noodles",
        "image_url": "http://res.cloudinary.com/...",
        "food_type": "non_veg",  // underscore format
        "base_price": "150.00",  // string format
        "rating": "4.5",         // string format
        "media_images": [],      // array of urls
        "media_videos": ["url1", "url2"] // array of urls
      }
    ],
    "total_items": 16
  }
}
```

## Data Mapping (API → Application)
The `menu-api.ts` file now properly maps:

| API Field | App Field | Transformation |
|-----------|-----------|-----------------|
| `data.data.results[]` | Menu items array | Extract from nested structure |
| `id` | `id` | Direct mapping |
| `name` | `name` | Direct mapping |
| `description` | `description` | Direct mapping |
| `base_price` | `price` | Parse string to number |
| `category` | `category` | Direct mapping |
| `image_url` | `image` | Direct mapping |
| `food_type` | `food_type` | Replace `_` with `-` (non_veg → non-veg) |
| `rating` | `rating` | Parse string to number |
| `media_images` | `images` | Convert URLs to MediaItem objects |
| `media_videos` | `videos` | Convert URLs to MediaItem objects |

## Debugging Checklist

### 1. Check Browser Console
Open DevTools (F12) and look for `[v0]` prefixed logs:
```
[v0] Loading menu with filters: {selectedCategory, selectedType, searchTerm}
[v0] API Response: {entire API response}
[v0] Menu items loaded: X items
[v0] Sample item: {first item with parsed data}
[v0] Extracted categories: [categories]
```

### 2. Verify API Response
The console should show:
- Raw API response with nested `data.data.results` structure
- Parsed items with correct field mapping
- Sample item showing `price` as number, `food_type` with hyphen, etc.

### 3. Check Network Tab
- Request URL should be: `/api/menu/public-view/`
- Status should be: `200 OK`
- Headers should include: `Authorization: Bearer your_token`

### 4. Expected Menu Item Structure (After Parsing)
```javascript
{
  id: "1c7da27d-ee08-41a1-8123-af31eeaff2a3",
  name: "Veg Noodles",
  description: "Grilled chicken noodles...",
  price: 150,                    // ← now a number
  category: "Noodles",
  food_type: "non-veg",          // ← hyphen format
  image: "http://res.cloudinary.com/...",
  images: [{url: "http://res.cloudinary.com/..."}],
  videos: [{url: "https://youtube.com/..."}],
  rating: 4.5,                   // ← now a number
}
```

## Common Issues & Solutions

### Issue: Menu items not displaying
**Solution:** 
1. Check console for API errors (401, 404, etc.)
2. Verify Bearer token is set in environment variables
3. Confirm API endpoint is accessible

### Issue: Images not showing
**Solution:**
1. Verify `image_url` field is present in API response
2. Check image URL is accessible (CORS headers)
3. Ensure `images` array is being populated

### Issue: Price shows as NaN or wrong value
**Solution:**
1. Check that `base_price` is being parsed correctly
2. Verify it's a string in the API response
3. Look for parseFloat errors in console

### Issue: Filter/search not working
**Solution:**
1. Check that categories are being extracted
2. Verify filter parameters are passed to fetchMenuItems
3. Check API accepts query parameters

## Testing Steps

1. **Start Development Server**
   ```bash
   npm run dev
   ```

2. **Open Menu Page**
   - Navigate to `/menu`
   - Open DevTools Console (F12)

3. **Check Logs**
   - Should see `[v0] Loading menu with filters...`
   - Should see `[v0] API Response:` with full response
   - Should see `[v0] Menu items loaded: X items`

4. **Verify Display**
   - Menu items should render in grid
   - Images should display
   - Food type badge should show (Veg/Non-Veg)
   - Price should show correctly

5. **Test Filtering**
   - Select category → check logs for filter params
   - Toggle food type → should re-fetch with correct params
   - Search for items → should show results

## Environment Variables Required

```
NEXT_PUBLIC_API_TOKEN=your_bearer_token_here
```

Set in project settings → Vars section
