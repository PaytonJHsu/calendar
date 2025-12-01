

let in_person = document.getElementById("event-location")
let location_label = document.getElementById("location_label")

let remote = document.getElementById("event-remote_url")
let url_label = document.getElementById("url_label")

remote.style.visibility= 'hidden'
url_label.style.visibility = 'hidden'
remote.required = false;

function updateLocationOptions(){
    console.log("update location called")
    let modality = document.getElementById("event-modality").value;
    
    if(modality === "in-person"){
        console.log("in person")
        in_person.style.visibility= 'visible'
        location_label.style.visibility= 'visible'
        remote.style.visibility= 'hidden'
        url_label.style.visibility = 'hidden'
        remote.required = false;
    }else if (modality === "remote"){
        console.log("event-url")
        in_person.style.visibility = 'hidden'
        location_label.style.visibility = 'hidden'
        remote.style.visibility = 'visible'
        url_label.style.visibility = 'visible'
        remote.required = true;
    }
}

  
const events = []

function getModalData(){
    return {
        name: document.getElementById("event-name").value,// name of the event from the form,
        category: document.getElementById("event-category").value,
        weekday: document.getElementById("event-weekday").value, //weekday of the event from the form,
        time: document.getElementById("event-time").value, //time of the event from the form,
        modality: document.getElementById("event-modality").value,//modality of the event from the form,
        location: document.getElementById("event-location").value, //if the modality is "In-person" then this has a value and remote_url is null,
        remote_url:document.getElementById("event-remote_url").value, //if the modality is "Remote" then this has a value location is null,
        attendees: document.getElementById("event-attendees").value//list of attendees from the form
    }

}

function resetModal(){
    let button = document.getElementById("submit-modal");
    button.innerText = "Save Event"
    button.onclick = saveEvent;
    document.getElementById('data-form').reset();
    _eventElement = null;
}

function saveEvent(event){

    let form = document.getElementById("data-form");

    if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
        form.classList.add('was-validated');
        return;
    }

    const eventDetails = getModalData();
    let eventId = `event-${events.length}`
    events.push(eventDetails);
    addEventToCalendarUI(eventDetails,eventId);
    resetModal();
}

function createInfo(eventDetails){
    let info = document.createElement('div');
    let color = 'white'
    switch(eventDetails.category){
        case 'A':
            color = 'lightgreen'
            break;
        case 'W':
            color = 'lightorange'
            break;
        case 'S':
            color = 'lightblue'
            break;
        case 'P':
            color = 'lightpink'
            break;
        case 'O':
        default:
            color = 'white'
            break;
    }
    info.style.backgroundColor = color

    info.innerHTML = `
    <h2>${eventDetails.name}</h2> 
    <p><strong>Time:</strong><br> ${eventDetails.time}</p> 
    <p><strong>Modality:</strong><br> ${eventDetails.modality}</p>`
    if(eventDetails.modality === "in-person" && eventDetails.location != ""){
        info.innerHTML += `<p><strong>Location:</strong><br> ${eventDetails.location}</p>`
    } 
    if(eventDetails.modality === "remote"){
        info.innerHTML += `<p> <strong>URL:</strong><br> <a href = " ${eventDetails.remote_url}">${eventDetails.remote_url}</a> </p>`
    }
    info.innerHTML += `<p><strong>Attendees:</strong><br> ${eventDetails.attendees}</p>`

    return info;
}

function createEventCard(eventDetails){
    let eventElement = document.createElement('div')
    eventElement.classList = 'event row border rounded m-1 py-1'

    eventElement.setAttribute('data-bs-toggle', 'modal');
    eventElement.setAttribute('data-bs-target', '#event-modal');

    let info = createInfo(eventDetails);
    eventElement.appendChild(info);
    eventElement.addEventListener('click', () => updateEventModel(eventDetails, eventElement))
    return eventElement;
}

let _eventElement = null;
function updateEvent(event){
    if(!_eventElement){
        console.log("no event selected to update");
        return;
    }

    let form = document.getElementById("data-form");
    if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
        form.classList.add('was-validated');
        return;
    }

    const eventDetails = getModalData();
    let info = createInfo(eventDetails);
    let oldDay = _eventElement.parentElement.id;
    console.log(oldDay);
    _eventElement.innerHTML = '';
    _eventElement.appendChild(info);
    let newDay = eventDetails.weekday;
    console.log(_eventElement.id);
    if(oldDay !== newDay){
        updateCalendarUI(oldDay,newDay, _eventElement.id);
    }
    resetModal();
}

function updateEventModel(eventDetails,eventElement) {

    let button = document.getElementById("submit-modal");
    button.innerText = "Update Event"
    _eventElement = eventElement;
    button.onclick = updateEvent

    document.getElementById("event-name").value = eventDetails.name;// name of the event from the form,
    document.getElementById("event-category").value = eventDetails.category;
    document.getElementById("event-weekday").value = eventDetails.weekday; //weekday of the event from the form,
    document.getElementById("event-time").value = eventDetails.time; //time of the event from the form,
    document.getElementById("event-modality").value = eventDetails.modality;//modality of the event from the form,
    document.getElementById("event-location").value = eventDetails.location; //if the modality is "In-person" then this has a value and remote_url is null,
    document.getElementById("event-remote_url").value = eventDetails.remote_url; //if the modality is "Remote" then this has a value location is null,
    document.getElementById("event-attendees").value = eventDetails.attendees;
}

function addEventToCalendarUI(eventInfo,eventId){
    let eventCard = createEventCard(eventInfo)
    eventCard.id = eventId;
    let weekday = document.getElementById(eventInfo.weekday);
    console.log(eventCard.id);
    weekday.appendChild(eventCard)
}

function updateCalendarUI(oldDay,newDay, eventId){
    
    let eventCard = document.getElementById(eventId);
    let newDayElement = document.getElementById(newDay);
    let oldDayElement = document.getElementById(oldDay);

    console.log(eventCard, oldDayElement, newDayElement);

    oldDayElement.removeChild(eventCard);
    newDayElement.appendChild(eventCard);
}