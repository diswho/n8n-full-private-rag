for (const item of $input.all()) {
    const mdContent = item.json.document?.md_content || '';
    // Regex to match markdown image syntax: ! [alt] (filename)
    const imageRegex = /!\[.*?\]\((.*?)\)/g;
    const imageNames = [];
    let match;

    while ((match = imageRegex.exec(mdContent)) !== null) {
        imageNames.push(match[1]);
    }
    item.json.imageNames = imageNames;
}
return $input.all();