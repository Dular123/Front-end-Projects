import React, { useContext,useState,useEffect } from 'react'
import Login from './components/Auth/Login'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import { AuthContext } from './context/AuthProvider'
 
const App = () => {

  const [user, setUser] = useState(null)
  const [logedInUserData, setLogedInUserData] = useState(null)
  const [userData,setUserData]=useContext(AuthContext)

  useEffect(() => {
  const loggedInUser = localStorage.getItem('loggedInUser')
  if (loggedInUser) {
    const userData = JSON.parse(loggedInUser)
    setUser(userData)
    if (userData.role === 'employee') {
      setLogedInUserData(userData.data)
    }
  }
}, [])



  const handleLogin = (email,password)=>{
   if(email=='admin@me.com' && password=='123'){
  const adminData = { role: 'admin' }
  setUser(adminData)
  localStorage.setItem('loggedInUser', JSON.stringify(adminData))
} else if(userData) {
  const employee = userData.find((e) => email === e.email && e.password === password)
  if(employee){
    const employeeData = { role: 'employee', data: employee }
    setUser(employeeData)
    setLogedInUserData(employee)
    localStorage.setItem('loggedInUser', JSON.stringify(employeeData))
  } else {
    alert("Invalid Credentials")
  }
}
  }
 
  return (
  <>
    {!user ? (
      <Login handleLogin={handleLogin} />
    ) : user.role === 'admin' ? (
      <AdminDashboard changeUser={setUser}/>
    ) : user.role === 'employee' ? (
      <EmployeeDashboard changeUser={setUser}
      data={logedInUserData} />
    ) : null}
  </>
)

}

export default App