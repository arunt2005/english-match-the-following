// ==========================================
// ⚙️ CONFIGURATION BLOCK (Edit your data here)
// ==========================================
const GAME_CONFIG = [
    { id: "1", key: "Swaminathan", value: "Copied the map" },
    { id: "2", key: "Mani", value: "Bundle of brinjals" },
    { id: "3", key: "School Clerk", value: "Believed to know question papers" },
    { id: "4", key: "Father", value: "Strict father" },
    { id: "5", key: "Atlas", value: "Europe" }
];

// ==========================================

const itemsColumn = document.getElementById('items-column');
const targetsColumn = document.getElementById('targets-column');
const submitBtn = document.getElementById('submit-btn');
const resetBtn = document.getElementById('reset-btn');
const scoreMsg = document.getElementById('score-msg');

let draggedItem = null;

// Initialize and generate the game components automatically
function initGame() {
    itemsColumn.innerHTML = "";
    targetsColumn.innerHTML = "";
    scoreMsg.innerText = "";

    // 1. Generate Column A (Draggable keys) - Scrambled/Shuffled randomly
    const shuffledKeys = [...GAME_CONFIG].sort(() => Math.random() - 0.5);
    shuffledKeys.forEach(item => {
        const dragEl = document.createElement('div');
        dragEl.className = 'draggable';
        dragEl.draggable = true;
        dragEl.id = item.id;
        dragEl.innerText = item.key;

        // Drag events
        dragEl.addEventListener('dragstart', () => draggedItem = dragEl);
        dragEl.addEventListener('dragend', () => draggedItem = null);

        itemsColumn.appendChild(dragEl);
    });

    // 2. Generate Column B (Static values and dropzones)
    GAME_CONFIG.forEach(item => {
        const rowEl = document.createElement('div');
        rowEl.className = 'match-row';

        const labelEl = document.createElement('span');
        labelEl.className = 'value-label';
        labelEl.innerText = item.value + ":";

        const dropzoneEl = document.createElement('div');
        dropzoneEl.className = 'dropzone';
        dropzoneEl.setAttribute('data-match', item.id);

        // Dropzone drag-drop events
        dropzoneEl.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropzoneEl.classList.add('hovered');
        });
        dropzoneEl.addEventListener('dragleave', () => dropzoneEl.classList.remove('hovered'));
        dropzoneEl.addEventListener('drop', () => {
            dropzoneEl.classList.remove('hovered');
            if (dropzoneEl.children.length === 0 && draggedItem) {
                dropzoneEl.appendChild(draggedItem);
            }
        });

        rowEl.appendChild(labelEl);
        rowEl.appendChild(dropzoneEl);
        targetsColumn.appendChild(rowEl);
    });
}

// Global drop zone target to allow dragging elements back to Column A
itemsColumn.addEventListener('dragover', (e) => e.preventDefault());
itemsColumn.addEventListener('drop', () => {
    if (draggedItem) itemsColumn.appendChild(draggedItem);
});

// Submit validation
submitBtn.addEventListener('click', () => {
    const dropzones = document.querySelectorAll('.dropzone');
    let correctCount = 0;
    let wrongCount = 0;
    let unanswered = 0;

    dropzones.forEach(dropzone => {
        const expectedMatch = dropzone.getAttribute('data-match');
        const placedItem = dropzone.firstElementChild;

        dropzone.className = 'dropzone'; // Reset validation styles

        if (!placedItem) {
            unanswered++;
            return;
        }

        if (placedItem.id === expectedMatch) {
            dropzone.classList.add('correct');
            correctCount++;
        } else {
            dropzone.classList.add('incorrect');
            wrongCount++;
        }
    });

    // Handle score reporting relative to the dynamic total items configuration
    const totalItems = GAME_CONFIG.length;

    if (unanswered > 0) {
        scoreMsg.style.color = "#e67e22";
        scoreMsg.innerText = `⚠️ Please match all items before submitting! (${unanswered} empty)`;
    } else {
        if (correctCount === totalItems) {
            scoreMsg.style.color = "#27ae60";
            scoreMsg.innerText = `🎉 Perfect! All ${correctCount}/${totalItems} are correct!`;
        } else {
            scoreMsg.style.color = "#c0392b";
            scoreMsg.innerText = `📊 Results: ${correctCount} Correct, ${wrongCount} Wrong (Out of ${totalItems}).`;
        }
    }
});

// Reset event handler triggers fresh map rendering
resetBtn.addEventListener('click', initGame);

// Run game generation on launch
initGame();