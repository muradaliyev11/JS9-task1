function name(text) {
    newText=text.replaceAll(/[^a-z]/gi,"");
    console.log(newText.length);   
}
name("How are you");