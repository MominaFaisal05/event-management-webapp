let events = [
    {
        name: "Tech Conference 2026",
        date: "2026-08-12",
        description:
        "A conference discussing AI, web development and future innovations."
    },
    {
        name: "Startup Meetup",
        date: "2026-07-02",
        description:
        "A networking meetup for entrepreneurs and startups."
    },
    {
        name: "Music Festival",
        date: "2025-12-15",
        description:
        "An outdoor music festival with live performances and entertainment."
    }

];
const eventList =
document.getElementById("eventList");

const eventForm =
document.getElementById("eventForm");

const warningMessage =
document.getElementById("warningMessage");

const searchInput =
document.getElementById("searchInput");

function displayEvents(filteredEvents = events){
    eventList.innerHTML = "";
    filteredEvents.sort((a,b)=>new Date(a.date) - new Date(b.date));
    filteredEvents.forEach((event,index)=>{
        const card = document.createElement("div");
        card.classList.add("event-card");
        const today = new Date();

        const eventDate = new Date(event.date);
        if(eventDate < today){
            card.classList.add("past-event");
        }
        card.innerHTML = `<h3>${event.name}</h3>
        <p><strong> Event Date </strong> ${event.date} </p>
        <p> ${event.description} </p>
        <button class="delete-btn" onclick="deleteEvent(${index})"> Delete Event </button>`; 
        eventList.appendChild(card);
    }
);
}
eventForm.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("eventName").value.trim();
    const date = document.getElementById("eventDate").value;
    const description = document.getElementById("eventDescription").value.trim(); 
    
    if(name === "" || date === "" || description === ""){
        warningMessage.textContent = "Please fill all fields before adding an event.";
        return;
    }
    warningMessage.textContent = "";
    const newEvent = {
        name:name,
        date:date,
        description:description
    };
    events.push(newEvent);
    displayEvents();
    eventForm.reset();
});

function deleteEvent(index){
    events.splice(index,1);
    displayEvents();
}
searchInput.addEventListener("keyup",
    function(){
        const searchValue = searchInput.value.toLowerCase();
        const filteredEvents = events.filter(event => event.name.toLowerCase()
            .includes(searchValue) || event.date.includes(searchValue)
        );
        displayEvents(filteredEvents);
    });
    displayEvents();