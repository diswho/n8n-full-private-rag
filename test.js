// Base URL for images
const baseUrl = "http://localhost:8080/";
// Loop over input items and inject full URLs into md_content
for (const item of $input.all()) {
    if (item.json.document && item.json.document.md_content) {
        // Replace relative image paths with full URLs
        // Pattern matches: ! [AltText] (image_filename.png)
        item.json.document.md_content = item.json.document.md_content.replace(
            /!\[([^\]]*)\]\(([^\)]+)\)/g,
            (match, altText, imagePath) => {
                // Only add base URL if it's not already a full URL
                if (!imagePath.startsWith('http://') &&
                    !imagePath.startsWith('https://')) {
                    return `! [${altText}] (${baseUrl}${imagePath})`;
                }
                return match;
            }
        );
    }
}
return $input.all();