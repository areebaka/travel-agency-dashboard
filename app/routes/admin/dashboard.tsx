import { Header } from 'components'
import React from 'react'

 const  Dashboard = () => {
  const user ={name: 'Areeba'}
  return (
    <main className='dashboard wrapper'>
      <Header 
      title={`Welcome ${user?.name ?? 'Guest'}👋`}
      description='Track activity, trends and popular destinations in real time' 
      />
        Dashboarding
    </main>
  )
}
export default Dashboard