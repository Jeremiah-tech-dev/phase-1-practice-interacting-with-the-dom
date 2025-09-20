const counter = document.getElementById('counter');
const minus = document.getElementById('minus');
const plus = document.getElementById('plus');
const heart = document.getElementById('heart');
const pause = document.getElementById('pause');
const commentForm = document.getElementById('comment-form');
const likesList = document.querySelector('.likes');
const commentsSection = document.querySelector('.comments');

let count = 0;
let isPaused = false;
let timerId;

function startTimer() {
  timerId = setInterval(() => {
    if (!isPaused) {
      count++;
      counter.innerText = count;
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
}

minus.addEventListener('click', () => {      
    if (!isPaused) {
        count--;
        counter.innerText = count;
    }
});

plus.addEventListener('click', () => {
    if (!isPaused) {
        count++;
        counter.innerText = count;
    }
});

heart.addEventListener('click', () => {
    if (!isPaused) {
        const existingLike = document.querySelector(`[data-num="${count}"]`);
        if (existingLike) {
            const likeCountSpan = existingLike.querySelector('span');
            let likeCount = parseInt(likeCountSpan.innerText);
            likeCount++;
            likeCountSpan.innerText = likeCount;
            existingLike.innerHTML = `${count} has been liked <span>${likeCount}</span> times`;
        } else {
            const newLike = document.createElement('li');
            newLike.setAttribute('data-num', count);
            newLike.innerHTML = `${count} has been liked <span>1</span> time`;
            likesList.appendChild(newLike);
        }
    }
});

pause.addEventListener('click', () => {
    isPaused = !isPaused;
    pause.innerText = isPaused ? 'resume' : 'pause';
    minus.disabled = isPaused;
    plus.disabled = isPaused;
    heart.disabled = isPaused;
});

commentForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const commentInput = event.target.elements['comment-input'];
    const commentText = commentInput.value;
    if (commentText && !isPaused) {
        const newComment = document.createElement('p');
        newComment.innerText = commentText;
        commentsSection.appendChild(newComment);
        commentInput.value = '';
    }
});