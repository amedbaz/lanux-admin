"use client"
import { useState, useEffect } from "react"
import "./style.css"
import { useRouter } from "next/navigation";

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

export default function dashboard() {

  const router = useRouter()

  const [showModal, setShowModal] = useState(false)
  const [confirmDeleteIndex, setConfirmDeleteIndex] = useState<number | null>(null)

  const [user, setUser] = useState("")
  const [password, setPassword] = useState("")
  const [date, setDate] = useState("")
  const [place, setPlace] = useState("")
  const [business, setBusiness] = useState("")
  const [Number, setNumber] = useState("")
  const [Delegate, setDelegate] = useState("")
  const [price, setPrice] = useState("")

  const [list, setList] = useState<UserItem[]>([])
  const [editIndex, setEditIndex] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const data = localStorage.getItem("users")
    if (data) {
      setList(JSON.parse(data))
    }
  }, [])

  function isExpired(dateValue: string) {
    const start = new Date(dateValue)
    const now = new Date()
    const startMonth = start.getFullYear() * 12 + start.getMonth()
    const nowMonth = now.getFullYear() * 12 + now.getMonth()
    return nowMonth - startMonth >= 1
  }

  const handleLogout = () => {
    localStorage.removeItem("auth")
    router.push("/")
  }

  function getExpireDate(dateValue: string) {
    const start = new Date(dateValue)
    const expire = new Date(start)
    expire.setMonth(expire.getMonth() + 1)
    return expire.toISOString().split("T")[0]
  }

  function saveUser() {

    if (!user || !password || !date || !place || !business || !Number || !Delegate || !price) return

    const newItem: UserItem = {
      user,
      password,
      date,
      place,
      business,
      Number,
      Delegate,
      price,
      manualStatus: "active",
    }

    if (editIndex !== null) {

      const newList = [...list]
      newList[editIndex] = newItem
      setList(newList)
      localStorage.setItem("users", JSON.stringify(newList))
      setEditIndex(null)

    } else {

      const newList = [...list, newItem]
      setList(newList)
      localStorage.setItem("users", JSON.stringify(newList))

    }

    setUser("")
    setPassword("")
    setDate("")
    setPlace("")
    setBusiness("")
    setNumber("")
    setDelegate("")
    setPrice("")
    setShowModal(false)
  }

  function editUser(index: number) {

    const item = list[index]

    setUser(item.user)
    setPassword(item.password)
    setDate(item.date)
    setPlace(item.place)
    setBusiness(item.business)
    setNumber(item.Number)
    setDelegate(item.Delegate)
    setPrice(item.price)

    setEditIndex(index)
    setShowModal(true)
  }

  function requestDelete(index: number) {
    setConfirmDeleteIndex(index)
  }

  function cancelDelete() {
    setConfirmDeleteIndex(null)
  }

  function confirmDelete() {

    if (confirmDeleteIndex !== null) {

      const newList = [...list]

      newList.splice(confirmDeleteIndex, 1)

      setList(newList)

      localStorage.setItem("users", JSON.stringify(newList))

      setConfirmDeleteIndex(null)

    }
  }

  function toggleStatus(index: number) {

    const item = list[index]

    if (isExpired(item.date)) return

    const newList = [...list]

    newList[index].manualStatus =
      newList[index].manualStatus === "active" ? "stop" : "active"

    setList(newList)

    localStorage.setItem("users", JSON.stringify(newList))
  }

  const filteredList = list.filter((item) => {

    if (isExpired(item.date)) return false

    return [item.user, item.place, item.Number, item.Delegate, item.price].some((field) =>
      field.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  return (
    <div className="container">
      <div className="panel">

        <div className="topbar">

          <button
            className="btnAdd"
            onClick={() => {
              setShowModal(true)
              setEditIndex(null)
            }}
          >
            Add User
          </button>

          <button
            className="btn"
            onClick={() => router.push("/Expire")}
          >
            Expire
          </button>

          <div className="searchContainer">

            <input
              type="text"
              placeholder="Search User, Place, Number, Delegate, Price..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="searchInput"
            />

          </div>

          <button
            className="btn"
            onClick={handleLogout}
            style={{
              marginLeft: "10px",
              backgroundColor: "red",
              border: "none",
              cursor: "pointer",
              color: "white",
            }}
          >
            Logout
          </button>

        </div>

        <div className="tableBox">

          <h1>Super Lunax</h1>

          <table>

            <thead>

              <tr>

                <th>ID</th>
                <th>User</th>
                <th>Password</th>
                <th>Active Date</th>
                <th>Expire Date</th>
                <th>Place</th>
                <th>Business</th>
                <th>Number</th>
                <th>Delegate</th>
                <th>Price</th>
                <th>Status</th>
                <th>Control</th>
                <th>Edit</th>
                <th>Delete</th>

              </tr>

            </thead>

            <tbody>

              {filteredList.map((item, index) => {

                const expired = isExpired(item.date)

                const status = expired ? "stop" : item.manualStatus

                const expireDate = getExpireDate(item.date)

                return (

                  <tr key={index}>

                    <td>{index + 1}</td>
                    <td>{item.user}</td>
                    <td>{item.password}</td>
                    <td>{item.date}</td>
                    <td>{expireDate}</td>
                    <td>{item.place}</td>
                    <td>{item.business}</td>
                    <td>{item.Number}</td>
                    <td>{item.Delegate}</td>
                    <td>{item.price}</td>

                    <td>
                      {status === "active"
                        ? <div className="greenCircle"></div>
                        : <div className="redCircle"></div>
                      }
                    </td>

                    <td>

                      {expired ? (

                        <button className="stopBtn" disabled>
                          Expired
                        </button>

                      ) : (

                        <button
                          className={status === "active" ? "stopBtn" : "activeBtn"}
                          onClick={() => toggleStatus(index)}
                        >
                          {status === "active" ? "Stop" : "Active"}
                        </button>

                      )}

                    </td>

                    <td>
                      <button className="editBtn" onClick={() => editUser(index)}>
                        Edit
                      </button>
                    </td>

                    <td>
                      <button
                        className="deleteBtn"
                        onClick={() => requestDelete(index)}
                      >
                        Delete
                      </button>
                    </td>

                  </tr>

                )

              })}

            </tbody>

          </table>

        </div>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modalBox">

            <h2>{editIndex !== null ? "Edit User" : "Add User"}</h2>

            <input placeholder="User Name" value={user} onChange={(e) => setUser(e.target.value)} />

            <input placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

            <input placeholder="Place" value={place} onChange={(e) => setPlace(e.target.value)} />

            <input placeholder="Business" value={business} onChange={(e) => setBusiness(e.target.value)} />

            <input placeholder="Number" value={Number} onChange={(e) => setNumber(e.target.value)} />

            <input placeholder="Delegate" value={Delegate} onChange={(e) => setDelegate(e.target.value)} />

            <input
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              onBlur={(e) => {
                const val = e.target.value
                if (val && !val.includes("IDQ")) {
                  setPrice(`${val},000 IDQ`)
                }
              }}
            />

            <div className="modalButtons">

              <button className="saveBtn" onClick={saveUser}>
                Save
              </button>

              <button className="closeBtn" onClick={() => setShowModal(false)}>
                Close
              </button>

            </div>

          </div>
        </div>
      )}

      {confirmDeleteIndex !== null && (
        <div className="modal">
          <div className="modalBox">

            <h2>Confirm Delete</h2>

            <p>Are you sure you want to delete this user?</p>

            <div className="modalButtons">

              <button className="closeBtn" onClick={cancelDelete}>
                No
              </button>

              <button className="deleteBtn1" onClick={confirmDelete}>
                Yes
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  )
}