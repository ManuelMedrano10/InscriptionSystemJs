$(document).ready(function () {
    //Variables
    const inputNameSelector = "#name";
    const inputProvinceSelector = "#province";
    const inputCitySelector = "#city";
    const inputSectorSelector = "#sector";
    const inputStreetSelector = "#street";
    const inputCareerSelector = "#career";

    const btnFormNextSelector = "#btn-form-next"
    const btnClearSelector = "#btn-clear";
    const btnIncriptionNextSelector = "#btn-inscription-next";
    const btnBackToFormSelector = "#btn-back-form";
    const btnConfirmIncriptionSelector = "#btn-confirm-inscription";
    const btnBackToInscriptionSelector = "#btn-back-inscription";

    const FormContainerSelector = "#form-container";
    const FormInscriptionSelector = "#inscription-subjects";

    let valueName = "";
    let valueProvince = "";
    let valueCity = "";
    let valueSector = "";
    let valueStreet = "";
    let valueCareer = "";
    let selectedSchedules = ["", "", "", "", ""];
    let careerSubjects = [];


    const careers = [
        {
            name: "Software",
            subjects: [
                "Fundamentos de Programacion",
                "Introducción a las bases de Datos",
                "Historia Dominicana",
                "Contabilidad Financiera",
                "Cálculo Diferencial"
            ]
        },
        {
            name: "Seguridad",
            subjects: [
                "Fundamentos de Redes",
                "Introducción a la elaboracion de Algoritmos",
                "Ética 1",
                "Sistema Operativo II",
                "Cálculo Diferencial"
            ]
        },
        {
            name: "Multimedia",
            subjects: [
                "Matemática Aplicada para Multimedia",
                "Introducción a la Comunicación Visual",
                "Historia Dominicana",
                "Razonamiento Crítico",
                "Gráficos de Mapa de Bits"
            ]
        },
        {
            name: "Mecatronica",
            subjects: [
                "Fundamentos de CAD",
                "Programacion para Mecatronicos",
                "Historia Dominicana",
                "Ingenieria De Los Materiales Aplicada",
                "Cálculo Diferencial"
            ]
        },
        {
            name: "Redes",
            subjects: [
                "Fundamentos de Redes",
                "Introducción a la elaboracion de Algoritmos",
                "Historia Dominicana",
                "Sistema Operativo II",
                "Cálculo Diferencial"
            ]
        }
    ];

    //Events
    $(FormContainerSelector).on("click", btnFormNextSelector, function () {
        SubjectInscription();
    });

    $(FormContainerSelector).on("click", btnClearSelector, function () {
        Clear();
    });

    $(FormContainerSelector).on("click", btnBackToFormSelector, function () {
        BackToForm();
    });

    $(FormContainerSelector).on("click", btnIncriptionNextSelector, function () {
        Confirmation();
    });

    $(FormContainerSelector).on("click", btnBackToInscriptionSelector, function () {
        BackToInscription();
    });

    $(FormContainerSelector).on("click", btnConfirmIncriptionSelector, function () {
        FinishInscription();
    });


    //Handlers

    function FinishInscription(){
        const htmlForm = GenerateForm();
        $(FormContainerSelector).html(htmlForm);
        Clear();

        alert("Se ha creado su inscripcion exitosamente.");
    }

    function BackToForm() {
        const htmlForm = GenerateForm();
        $(FormContainerSelector).html(htmlForm);

        $(inputNameSelector).val(valueName);
        $(inputProvinceSelector).val(valueProvince);
        $(inputCitySelector).val(valueCity);
        $(inputSectorSelector).val(valueSector);
        $(inputStreetSelector).val(valueStreet);
        $(inputCareerSelector).val(valueCareer);
    }

    function BackToInscription() {
        const htmlInscription = GenerateInscription(valueCareer);
        $(FormContainerSelector).html(htmlInscription);

        selectedSchedules.forEach((val, index) => {
            if (val !== "") {
                $(`input[name='subject-${index}'][value='${val}']`).prop("checked", true);
            }
        });
    }

    function SubjectInscription() {
        valueName = $(inputNameSelector).val();
        valueProvince = $(inputProvinceSelector).val();
        valueCity = $(inputCitySelector).val();
        valueSector = $(inputSectorSelector).val();
        valueStreet = $(inputStreetSelector).val();
        valueCareer = $(inputCareerSelector).val();

        if (Validate()) {
            var htmlInscription = GenerateInscription(valueCareer);
            $(FormContainerSelector).html(htmlInscription);
        } else {
            alert("Todos los campos son requeridos.");
        }
    }

    function SaveInscription() {
        let isValid = true;

        for (let index = 0; index < 5; index++) {
            const selected = $(`input[name='subject-${index}']:checked`).val();
            const container = $(`#radio-container-subject-${index}`);

            if (selected) {
                selectedSchedules[index] = selected;
                container.addClass("input-success");
                container.removeClass("input-error");
            } else {
                selectedSchedules[index] = "";
                container.addClass("input-error");
                container.removeClass("input-success");
                isValid = false;
            }
        }
        if (!isValid) {
            alert("Todas las materias deben teenr un horario seleccionado.");
        }
        return isValid;
    }

    function Confirmation() {
        if (SaveInscription()) {
            var htmlConfirmation = GenerateConfirmation();
            $(FormContainerSelector).html(htmlConfirmation);
        }
    }

    function GenerateConfirmation() {

        let subjectRows = "";

        careerSubjects.forEach((subject, index) => {
            const schedule = selectedSchedules[index];

            const day = schedule.split(" ")[0];
            
            let cells = {
                "Lu": "<td></td>",
                "Ma": "<td></td>",
                "Mi": "<td></td>",
                "Ju": "<td></td>",
                "Vi": "<td></td>",
                "Sa": "<td></td>"
            }

            if(cells[day]){
                cells[day] = `<td class="text-center">${schedule}</td>`;
            }

            subjectRows += `
                <tr>
                    <th scope="row">${subject}</th>
                    ${cells["Lu"]}
                    ${cells["Ma"]}
                    ${cells["Mi"]}
                    ${cells["Ju"]}
                    ${cells["Vi"]}
                    ${cells["Sa"]}
                </tr>
            `;
        });

        const htmlConfirmation = `<div class="row d-flex justify-content-center mb-3">
                        <div class="col-12 col-sm-7">
                            <div class="card mb-3 mt-3">
                                <div class="card-header bg-success text-light">
                                    <h4>Confirmacion</h4>
                                </div>
                                <div class="card-body">
                                    <div class="card">
                                        <div class="card-header bg-primary text-light">
                                            <h6>Datos basicos</h6>
                                        </div>
                                        <ul class="list-group list-group-flush">
                                            <li class="list-group-item">Nombre: ${valueName}</li>
                                            <li class="list-group-item">Provincia: ${valueProvince}</li>
                                            <li class="list-group-item">Ciudad: ${valueCity}</li>
                                            <li class="list-group-item">Sector: ${valueSector}</li>
                                            <li class="list-group-item">Calle: ${valueStreet}</li>
                                            <li class="list-group-item">Carrera: ${valueCareer}</li>
                                        </ul>
                                    </div>
                                    <table class="table table-success mt-3 mb-3">
                                        <thead>
                                            <tr>
                                                <th scope="col">Asignatura</th>
                                                <th scope="col">Lu</th>
                                                <th scope="col">Ma</th>
                                                <th scope="col">Mi</th>
                                                <th scope="col">Ju</th>
                                                <th scope="col">Vi</th>
                                                <th scope="col">Sa</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            ${subjectRows}
                                        </tbody>
                                    </table>
                                    <div>
                                        <buttonn id="btn-confirm-inscription" class="btn btn-success float-end">Finalizar
                                        </buttonn>
                                        <buttonn id="btn-back-inscription"
                                            class="btn btn-outline-warning float-end me-2">Ir a
                                            inscripcion</buttonn>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>`;

        return htmlConfirmation;
    }

    function GenerateForm() {
        const htmlForm = `<div class="row d-flex justify-content-center">
                <div class="col-12 col-sm-7">
                    <div class="card mt-3 mb-3">
                        <div class="card-header bg-secondary text-light">
                            <h4>Datos personales</h4>
                        </div>
                        <div class="card-body">
                            <div class="mb-3">
                                <div class="mb-3">
                                    <label for="name" class="form-label">Nombre: </label>
                                    <input id="name" class="form-control" type="text" />
                                </div>
                                <div class="mb-3">
                                    <label for="province" class="form-label">Provincia:</label>
                                    <input id="province" class="form-control" type="text" />
                                </div>
                                <div class="mb-3">
                                    <label for="city" class="form-label">Ciudad:</label>
                                    <input id="city" class="form-control" type="text" />
                                </div>
                                <div class="mb-3">
                                    <label for="sector" class="form-label">Sector:</label>
                                    <input id="sector" class="form-control" type="text" />
                                </div>
                                <div class="mb-3">
                                    <label for="street" class="form-label">Calle:</label>
                                    <input id="street" class="form-control" type="text" />
                                </div>
                                <div class="mb-3">
                                    <label for="career" class="form-label">Carrera:</label>
                                    <select id="career" class="form-select">
                                        <option value="">Selecciona una opción</option>
                                        <option value="Software">Software</option>
                                        <option value="Seguridad">Seguridad informática</option>
                                        <option value="Multimedia">Multimedia</option>
                                        <option value="Mecatronica">Mecatrónica</option>
                                        <option value="Redes">Redes de información</option>
                                    </select>
                                </div>
                                <div>
                                    <buttonn id="btn-form-next" class="btn btn-primary float-end">Siguiente</buttonn>
                                </div>
                                <div>
                                    <buttonn id="btn-clear" class="btn btn-warning float-end me-2">Limpiar</buttonn>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;

        return htmlForm;
    }

    function CareerSelection(careerSelected) {
        const foundCareer = careers.find(c => c.name === careerSelected);
        if (foundCareer) {
            careerSubjects = foundCareer.subjects;
        } else {
            careerSubjects = [];
        }
    }

    function GenerateInscription(valueCareerSelected) {
        CareerSelection(valueCareerSelected);

        let accordionItems = "";

        const schedules = [
            ["Lu 18:00 - 22:00", "Mi 14:00 - 18:00", "Vi 08:00 - 12:00"],
            ["Ma 18:00 - 22:00", "Ju 14:00 - 18:00", "Sa 09:00 - 13:00"],
            ["Lu 08:00 - 12:00", "Mi 08:00 - 12:00", "Vi 14:00 - 18:00"],
            ["Ma 14:00 - 18:00", "Ju 08:00 - 12:00", "Sa 14:00 - 18:00"],
            ["Lu 14:00 - 18:00", "Mi 18:00 - 22:00", "Vi 18:00 - 22:00"]
        ];

        careerSubjects.forEach((subject, index) => {
            const subjectId = `subject-${index}`;
            const isFirst = index === 0 ? "show" : "";

            let radioOptions = "";
            schedules[index].forEach((time, schedIndex) => {
                radioOptions += `
                    <div class="form-check form-check-inline">
                        <input class="form-check-input" type="radio" 
                               name="subject-${index}" 
                               id="opt-${index}-${schedIndex}" 
                               value="${time}" />
                        <label class="form-check-label" for="opt-${index}-${schedIndex}">${time}</label>
                    </div>
                `;
            });

            accordionItems += `
                <div class="accordion-item mb-3">
                    <h2 class="accordion-header">
                        <button class="accordion-button ${index !== 0 ? 'collapsed' : ''}" type="button" 
                                data-bs-toggle="collapse" data-bs-target="#collapse-${subjectId}">
                            ${subject}
                        </button>
                    </h2>
                    <div id="collapse-${subjectId}" class="accordion-collapse collapse ${isFirst}" 
                         data-bs-parent="#inscription-subjects">
                        <div class="accordion-body">
                            <div id="radio-container-${subjectId}" class="mb-3 text-center p-2">
                                ${radioOptions}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        const htmlInscription = `<div class="row d-flex justify-content-center mb-3">
                        <div class="col-12 col-sm-7">
                            <div class="card mb-3 mt-3">
                                <div class="card-header bg-primary text-light">
                                    <h4>Seleccion de materias</h4>
                                </div>
                                <div class="card-body">
                                    <div class="accordion" id="inscription-subjects">
                                        ${accordionItems}
                                    </div>
                                    <div>
                                        <buttonn id="btn-inscription-next" class="btn btn-primary float-end">Siguiente
                                        </buttonn>
                                        <buttonn id="btn-back-form" class="btn btn-outline-warning float-end me-2">Ir al
                                            formulario</buttonn>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>`;

        return htmlInscription;
    }

    function Clear() {
        $(inputNameSelector).val("").removeClass("input-success").removeClass("input-error").focus();
        $(inputProvinceSelector).val("").removeClass("input-success").removeClass("input-error");
        $(inputCitySelector).val("").removeClass("input-success").removeClass("input-error");
        $(inputSectorSelector).val("").removeClass("input-success").removeClass("input-error");
        $(inputStreetSelector).val("").removeClass("input-success").removeClass("input-error");
        $(inputCareerSelector).val("").removeClass("input-success").removeClass("input-error");

        valueName = "";
        valueProvince = "";
        valueCity = "";
        valueSector = "";
        valueStreet = "";
        valueCareer = "";
        selectedSchedules = ["", "", "", "", ""];
    }

    function Validate() {
        let isValid = true;

        isValid = InputValidator(inputNameSelector, isValid);
        isValid = InputValidator(inputProvinceSelector, isValid);
        isValid = InputValidator(inputCitySelector, isValid);
        isValid = InputValidator(inputSectorSelector, isValid);
        isValid = InputValidator(inputStreetSelector, isValid);
        isValid = InputValidator(inputCareerSelector, isValid);

        return isValid;
    }

    function InputValidator(inputSelector, isValid) {
        const value = $(inputSelector).val();

        if (value === "" || value === null || value === undefined) {
            $(inputSelector).addClass("input-error");
            $(inputSelector).removeClass("input-success");
            return false;
        } else {
            $(inputSelector).addClass("input-success");
            $(inputSelector).removeClass("input-error");
        }

        if (!isValid) {
            return false;
        } else {
            return true;
        }
    }
});