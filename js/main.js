// Show the next element in the queue
function showNext() {
    q = document.getElementsByClassName('hidden-queue');
    e = q[0];
    e.classList.remove('hidden-queue');
    e.style.display = 'block'
    if (q.length < 1) {
        removeQueueButtons();
    }
}

// Show the next element in the queue
function showAll() {
    q = document.querySelectorAll('.hidden-queue');
    q.forEach(e => {
        e.classList.remove('hidden-queue');
        e.style.display = 'block'
    });
    removeQueueButtons();
}

function removeQueueButtons() {
    if (next = document.getElementById('next')) {
        next.style.display = 'none';
    }
    if (all = document.getElementById('all')) {
        all.style.display = 'none';
    }
}

if (next = document.getElementById('next')) next.onclick = showNext;
if (all = document.getElementById('all')) all.onclick = showAll;
