import { useRef, useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [open, setOpen] = useState(false)
  const [dob,setDob]=useState('');
  const modalRef=useRef(null);

  const openModal=()=>{
    setOpen(true);
    
    
  }
 const handleSubmit = (e) => {
  e.preventDefault();

  const today = new Date().toISOString().split("T")[0];

  if (dob > today) {
    alert("Invalid date of birth. Date of birth cannot be in the future.");
    return;
  }

  const phone = document.getElementById("phone").value;

  if (phone.length !== 10) {
    alert("Please enter a valid 10-digit phone number");
    return;
  }

  // alert("Form submitted successfully!");
};
console.log(dob);
useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);


  return (
    <>
    <div  className={!open?"mainPage":"modalPage"} style={{height:'700px', width:'900px'}}>
      <h1>User Details Modal</h1>
      <button onClick={openModal} style={{background:'lightblue'}}>Open Form</button>
      
      {open &&(
        <form onSubmit={handleSubmit}>
        <div className='modal' ref={modalRef} style={{height:'400px', marginTop:'20px', width:'400px', margin:'auto',background:'white', borderStyle:'none',  borderRadius:'5px'}}>
          <div className='modal-content'>
          <div style={{textAlign:'center'}}><h2>Fill Details</h2></div>
          <div style={{textAlign:'center'}}>Username:</div>
          <div style={{textAlign:'center'}}><input type='text' id='username' style={{padding:'8px',width:'300px',borderStyle:'1px solid black',  borderRadius:'5px'}} required></input></div>
          <div style={{textAlign:'center'}}>Email Address:</div>
          <div style={{textAlign:'center'}}><input type='email' id='email' style={{padding:'8px',width:'300px',borderStyle:'1px solid black',  borderRadius:'5px'}} required></input></div>
          <div style={{textAlign:'center'}}>Phone Number:</div>
          <div style={{textAlign:'center'}}><input
    id="phone"
    type="text"
    maxLength={10}
    style={{
      padding:'8px',
      width:'300px',
      border:'1px solid black',
      borderRadius:'5px'
    }}
    onInput={(e) => {
      // only digits allowed
      e.target.value = e.target.value.replace(/\D/g, "");
    }}
    required
  /></div>
          <div style={{textAlign:'center'}}>Date of Birth:</div>
          <div style={{textAlign:'center'}}><input type='date' id='dob' value={dob} onChange={(e)=>setDob(e.target.value)} style={{padding:'8px',width:'300px', borderStyle:'1px solid black',  borderRadius:'5px'}} required></input></div>
          
          <div style={{textAlign:'center'}}>
              <button type='submit' className='submit-button'
    // onClick={() => {
    //   const phone = document.getElementById("phoneInput").value;

    //   if (phone.length !== 10) {
    //     alert("Please enter a valid 10-digit phone number");
    //   } 
    // }}
    style={{marginTop:'5px', background:'lightblue'}}
  >
    Submit
  </button></div>

</div>
        </div>
        </form>
      )}
      </div>
    </>
  )
}

export default App
