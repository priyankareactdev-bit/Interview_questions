// Highlight all of the words over 8 characters long in the paragraph text (with a yellow background for example)
// Get the <p> element from the HTML document


// Highlight all words over 8 characters long in the paragraph text (with a yellow background)
const paragraph = document.querySelector("p");
const words = paragraph.textContent.split(' ');

paragraph.innerHTML = words.map((word) => {
    return word.length > 8 ? `<span style="background-color: yellow">${word}</span>` : word;
}).join(' ');
