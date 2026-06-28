import { setLocalStorage, getLocalStorage, getParam } from "./utils.mjs";
import { guid } from "./uid.js";

const addCommentButton = document.getElementById("addCommentBtn");
const commentInput = document.getElementById("comment-input");
const commentsContainer = document.getElementById("comments-container");
const productId = getParam("product");
const commentsStorageKey = `comments:${productId}`;
let comments = getLocalStorage(commentsStorageKey) || [];

function renderComments() {
  commentsContainer.replaceChildren();

  if (comments.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.classList.add("comments-empty");
    emptyMessage.textContent = "No comments yet. Start the conversation.";
    commentsContainer.appendChild(emptyMessage);
    return;
  }

  comments.forEach((comment) => {
    const commentCard = document.createElement("article");
    const commentAuthor = document.createElement("span");
    const commentBody = document.createElement("p");

    commentCard.classList.add("comment-item");
    commentAuthor.classList.add("comment-item__author");
    commentAuthor.textContent = `Camper ${comment.id.slice(0, 8)}`;
    commentBody.textContent = comment.text;
    commentCard.append(commentAuthor, commentBody);
    commentsContainer.appendChild(commentCard);
  });
}

function addComment() {
  const text = commentInput.value.trim();
  if (!text) return;

  comments.unshift({ id: guid(), text });
  comments = comments.slice(0, 10);
  setLocalStorage(commentsStorageKey, comments);
  renderComments();
  commentInput.value = "";
  commentInput.focus();
}

addCommentButton.addEventListener("click", addComment);
renderComments();
