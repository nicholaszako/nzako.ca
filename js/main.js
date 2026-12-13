// Show the next element in the queue
function showNext() {
    q = document.getElementsByClassName('hidden-queue');
    e = q[0];
    e.classList.remove('hidden-queue');
    e.style.display = 'inline'
    if (q.length < 1) {
        document.getElementById('next').style.display = 'none';
    }
}

document.getElementById('next').onclick = showNext;