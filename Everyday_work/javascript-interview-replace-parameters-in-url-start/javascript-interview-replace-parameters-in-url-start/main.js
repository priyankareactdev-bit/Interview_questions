// Write a function to Replace parameters in url

const initialUrl = "/posts/:postId/comments/:commentId";




const replaceParamsInUrl=(url,replacement)=>{
  return replacement.reduce((acc,replacements)=>{
    return acc.replace(":"+replacements.from,replacements.to);
  },url);
}
const resultUrl = replaceParamsInUrl(initialUrl, [
  { from: "postId", to: "1" },
  { from: "commentId", to: "3" },
]);
console.log(resultUrl);