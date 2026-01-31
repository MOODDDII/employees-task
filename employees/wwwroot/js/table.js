$(document).ready(function () {

    let editId = null;

    const table = $("#employeesTable").DataTable({
        ajax: {
            url: "/employee/list",
            dataSrc: ""
        },

        info: false,
        dom:
            "<'row mb-2'<'col-12 d-flex justify-content-between align-items-center'l f>>" +
            "<'row'<'col-12'tr>>" +
            "<'row mt-3'<'col-12 d-flex justify-content-center'p>>",

        columns: [
            { data: null, defaultContent: "", orderable: false },
            { data: "id", visible: false },
            { data: "imie" },
            { data: "nazwisko" },
            { data: "stanowisko" },
            { data: "lokalizacja" },
            { data: "dataRozpoczecia", render: d => d.substring(0, 10) },
            { data: "zarobki" },
            {
                data: null,
                orderable: false,
                render: () => `
                    <button class="btn btn-sm btn-warning edit-btn">Edytuj</button>
                    <button class="btn btn-sm btn-danger delete-btn">Usuń</button>
                `
            }
        ],

        responsive: { details: { target: 0 } },
        columnDefs: [{ className: "control", targets: 0 }],
        order: [[3, "asc"]],
        info: false,

        language: {
            url: "//cdn.datatables.net/plug-ins/1.13.8/i18n/pl.json"
        },

        initComplete: function () {
            const input = $('.dataTables_filter input');
            input.attr('placeholder', 'Szukaj...')
                .addClass('form-control form-control-sm')
                .css('width', '180px');

            $('.dataTables_filter label').contents()
                .filter((_, el) => el.nodeType === 3)
                .remove();
        }
    });

    $.fn.dataTable.ext.search.push(function (_, data) {
        const min = parseFloat($("#salaryMin").val()) || 0;
        const max = parseFloat($("#salaryMax").val()) || Infinity;
        const salary = parseFloat(data[7]) || 0;
        return salary >= min && salary <= max;
    });

    $("#applyFilters").on("click", function () {
        table.column(4).search($("#filterPosition").val());
        table.column(5).search($("#filterLocation").val());
        table.draw();
    });

    $("#filtersForm").on("reset", function () {
        setTimeout(() => {
            table.columns().search("").draw();
        }, 0);
    });

    $("#addEmployeeForm").on("submit", function (e) {
        e.preventDefault();

        const emp = {
            imie: $("#inputName").val(),
            nazwisko: $("#inputSurname").val(),
            stanowisko: $("#inputPosition").val(),
            lokalizacja: $("#inputLocation").val(),
            dataRozpoczecia: $("#inputDate").val(),
            zarobki: $("#inputEarn").val()
        };

        $.ajax({
            url: editId ? `/employee/${editId}` : "/employee",
            type: editId ? "PUT" : "POST",
            contentType: "application/json",
            data: JSON.stringify(emp),
            success: () => {
                table.ajax.reload(null, false);
                $("#employeeModal").modal("hide");
                $("#addEmployeeForm")[0].reset();
                editId = null;
            }
        });
    });

    $("#employeesTable").on("click", ".edit-btn", function () {
        const d = table.row($(this).closest("tr")).data();
        editId = d.id;

        $("#inputName").val(d.imie);
        $("#inputSurname").val(d.nazwisko);
        $("#inputPosition").val(d.stanowisko);
        $("#inputLocation").val(d.lokalizacja);
        $("#inputDate").val(d.dataRozpoczecia.substring(0, 10));
        $("#inputEarn").val(d.zarobki);

        $("#employeeModal").modal("show");
    });

    $("#employeesTable").on("click", ".delete-btn", function () {
        const d = table.row($(this).closest("tr")).data();
        if (!confirm("Usunąć pracownika?")) return;

        $.ajax({
            url: `/employee/${d.id}`,
            type: "DELETE",
            success: () => table.ajax.reload(null, false)
        });
    });

    $("#exportCsvBtn").on("click", function () {
        let csv = ["Imię;Nazwisko;Stanowisko;Lokalizacja;Data;Zarobki"];

        table.rows({ filter: "applied" }).every(function () {
            const d = this.data();
            csv.push([
                d.imie,
                d.nazwisko,
                d.stanowisko,
                d.lokalizacja,
                d.dataRozpoczecia.substring(0, 10),
                d.zarobki
            ].join(";"));
        });

        const blob = new Blob(["\uFEFF" + csv.join("\n")], { type: "text/csv" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "pracownicy.csv";
        a.click();
    });

});
