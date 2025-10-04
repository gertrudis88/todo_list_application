// Ambil elemen-elemen HTML
const form = document.querySelector('.add');
const taskInput = document.querySelector('.add input[type="text"]');
const dateInput = document.querySelector('.add input[type="date"]');
const tbody = document.querySelector('.todo-table tbody');
const filterBtn = document.querySelector('.filter');
const deleteAllBtn = document.querySelector('.delete-all');

// Array untuk menyimpan data task
let tasks = [];


// Menambahkan Data
form.addEventListener('submit', function(e) {
    e.preventDefault(); // agar halaman tidak reload

    const task = taskInput.value.trim();
    const dueDate = dateInput.value;

    if(task && dueDate) {
        const taskObj = {
            id: Date.now(), // id unik
            task: task,
            dueDate: dueDate,
            status: 'Pending'
        };

        tasks.push(taskObj); // tambahkan ke array
        renderTable(); // tampilkan di tabel
        form.reset(); // bersihkan input
    }
});

// Menampilkan Data di table
function renderTable(filterStatus = null) {
    tbody.innerHTML = ''; // kosongkan tbody

    // pilih data sesuai filter jika ada
    const displayTasks = filterStatus 
        ? tasks.filter(t => t.status === filterStatus) 
        : tasks;

    if(displayTasks.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-row">
                <td colspan="4">No task found</td>
            </tr>
        `;
        return;
    }

    displayTasks.forEach(task => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${task.task}</td>
            <td>${task.dueDate}</td>
            <td>${task.status}</td>
            <td>
                <button class="complete-btn">Done</button>
                <button class="delete-btn">Delete</button>
            </td>
        `;

        // tombol selesai
        tr.querySelector('.complete-btn').addEventListener('click', () => {
            task.status = task.status === 'Pending' ? 'Done' : 'Pending';
            renderTable();
        });

        // tombol hapus
        tr.querySelector('.delete-btn').addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id);
            renderTable();
        });

        tbody.appendChild(tr);
    });
}

// Filter dan Delete All
filterBtn.addEventListener('click', () => {
    renderTable('Done'); // tampilkan hanya task yang Done
});

deleteAllBtn.addEventListener('click', () => {
    if(confirm('Are you sure you want to delete all tasks?')) {
        tasks = [];
        renderTable();
    }
});


