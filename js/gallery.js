/* Name this external file gallery.js */

function upDate(previewPic) {
  /*
   * 1) Log the event, alt text, and source URL to the console
   * 2) Change the background image of the div with id="image"
   *    to the source file of the preview image
   * 3) Change the text of the div with id="image"
   *    to the alt text of the preview image
   */
  console.log("upDate triggered!");
  console.log("Alt:", previewPic.alt);
  console.log("Src:", previewPic.src);

  var imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
  imageDiv.innerHTML = previewPic.alt;
}

function unDo() {
  /*
   * 1) Update the url for the background image of the div with id="image"
   *    back to the original value of url('')
   * 2) Change the text of the div with id="image"
   *    back to the original text: "Hover over an image below to display here."
   */
  console.log("unDo triggered!");

  var imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.innerHTML = "Hover over an image below to display here.";
}
