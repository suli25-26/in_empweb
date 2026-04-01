import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'

const url = "http://localhost:8000/employees"

fetch(url)
.then(response => response.json())
.then(result => {
    console.log(result)
    renderTable(result)
})
.catch(err => console.error(err))

function renderTable(emps) {
    var rows = '';
    for(const emp of emps) {
        console.log(emp.id)
        var row = `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.city}</td>
                <td>${emp.salary}</td>
            </tr>
        `
        rows += row
    }
    document.querySelector('#tbody').innerHTML = rows
}

