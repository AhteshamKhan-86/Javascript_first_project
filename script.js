const checkboxlist = document.querySelectorAll ('.custom-cheakbox')
const inputfields = document.querySelectorAll ('.goal-input')
const errorlabel = document.querySelector('Error-label')
const progresslabel = document.querySelector('.progress-label')
const progressbar = document.querySelector('.progress-bar')
const progressvalue = document.querySelector('.progress-value')
const lastquotes = document.querySelector('.last-label')

const allquotes = [
    'Raise the bar by completing your goals!',
    'well begun is half done!',
    'just a step away, keep going!',
    'Whoa! you you just completed all the goals, time for chill ʘ‿ʘ'
]

const quotes = [
  "Move one step ahead, today!",
  "Just start. — Mark Twain",
  "Small steps win. — Robert Collier",
  "Done beats perfect. — Nelson Mandela"
];



const allgoals = JSON.parse(localStorage.getItem('allgoals')) || {
    first :{
        name:'',
        completed:false
    },
    second :{
        name:'',
        completed:false
    },
    third :{
        name:'',
        completed:false
    }
};
let completedgoalscount = Object.values(allgoals).filter((goal) => goal.completed).length;
progressvalue.style.width = `${completedgoalscount / 3 * 100}%`
progressvalue.firstElementChild.innerText = `${completedgoalscount} / 3 completed`
progresslabel.innerText = allquotes[completedgoalscount]
lastquotes.innerText = quotes[completedgoalscount]



checkboxlist.forEach((checkbox) => {
    checkbox.addEventListener('click', (e) => {
        const allfieldsfilled = [...inputfields].every((input) => {
            return input.value
        })
        if(allfieldsfilled){
            checkbox.parentElement.classList.toggle('completed')
            const inputid = checkbox.nextElementSibling.id
            allgoals[inputid].completed = !allgoals[inputid].completed
            completedgoalscount = Object.values(allgoals).filter((goal) => goal.completed).length;
            progressvalue.style.width = `${completedgoalscount / 3 * 100}%`
            progressvalue.firstElementChild.innerText = `${completedgoalscount} / 3 completed`
            progresslabel.innerText = allquotes[completedgoalscount]
            lastquotes.innerText = quotes[completedgoalscount]
            localStorage.setItem('allgoals', JSON.stringify(allgoals));
        }
        else{
            progressbar.parentElement.classList.add('show-error')
        }
    })
})

inputfields.forEach((input) => {

    input.value = allgoals[input.id].name

    if(allgoals[input.id].completed){
        input.parentElement.classList.add('completed')
    }

    input.addEventListener('focus',() => {
        progressbar.parentElement.classList.remove('show-error')
    })

    input.addEventListener('input', (e) => {
        if(allgoals[input.id].completed){
        input.value = allgoals[input.id].name
        return
    }

    allgoals[input.id].name = input.value
        
    localStorage.setItem('allgoals', JSON.stringify(allgoals));
  })
})