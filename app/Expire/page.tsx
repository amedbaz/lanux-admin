"use client"
import { useEffect, useState } from "react"

type UserItem = {
  user: string
  password: string
  date: string
  place: string
  business: string
  Number: string
  Delegate: string
  price: string
  manualStatus: "active" | "stop"
}

export default function ExpiredPage() {
  const [expiredUsers, setExpiredUsers] = useState<UserItem[]>([])

  useEffect(() => {
    const data = localStorage.getItem("users")
    if (data) {
      const users: UserItem[] = JSON.parse(data)
      const expired = users.filter(item => {
        const start = new Date(item.date)
        const now = new Date()
        return (now.getFullYear()-start.getFullYear())*12 + (now.getMonth()-start.getMonth()) >= 1
      })
      setExpiredUsers(expired)
    }
  }, [])

  return (
    <div className="container">
      <div className="panel">
        <div className="tableBox">
          <h1>Expired Users</h1>
          <table>
            <thead>
              <tr>
                <th>ID</th><th>User</th><th>Place</th><th>Business</th>
                <th>Number</th><th>Delegate</th><th>Price</th>
              </tr>
            </thead>
            <tbody>
              {expiredUsers.map((item,index)=>(
                <tr key={index}>
                  <td>{index+1}</td>
                  <td>{item.user}</td><td>{item.place}</td><td>{item.business}</td>
                  <td>{item.Number}</td><td>{item.Delegate}</td><td>{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}