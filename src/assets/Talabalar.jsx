import React, { useEffect, useState } from 'react'

function Talabalar() {
    const [data, setData] = useState([])
    const [showEdit, setShowEdit] = useState(false)
    const [talaba, setTalaba] = useState({ism: '', yosh: 0, kurs: '', id: 0})
    const [search, setSearch] = useState('')
    const [showPost, setshowPost] = useState(false)

    const [newTalaba, setNewTalaba] = useState({ism: '', yosh: 0, kurs: ''})

    console.log(newTalaba); 
    
    function malumotOlish(){
         fetch('http://127.0.0.1:8000/talabalar')
        .then((res)=>{
            return res.json()
        })
        .then((getData)=>{
            setData(getData)
        })
    }

    useEffect(()=>{
       malumotOlish()
    },[])

    function deleteStudent(id){
        fetch(`http://127.0.0.1:8000/talaba-ochirish/${id}`, {
            method: 'DELETE'})
            .then((res)=>{
                if(res.status == 200){
                    alert('O`chdi')
                  malumotOlish()
                }
            })
    }
    function editStudent(item){
        setShowEdit(true)
        console.log(item.id)
       setTalaba({ism: item.ism, yosh: item.yosh, kurs: item.kurs, id: item.id})
    }

    function editSave(){
        fetch(`http://127.0.0.1:8000/talaba-ozgartirish/${talaba.id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                ism:talaba.ism,
                yosh:talaba.yosh,
                kurs:talaba.kurs
            })
        })
        .then((res)=>{
            if(res.ok){
                alert("O'zgardi")
                 malumotOlish()
            }else{
                alert('Xato')
            }
        })
    }

    function addStudent(){
        fetch(`http://127.0.0.1:8000/talaba-qoshish`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(newTalaba)
        })
        .then((res)=>{
            if(res.ok){
                alert("Qo'shildi")
                malumotOlish()
                setNewTalaba({ism: '', yosh: 0, kurs: ''})
            }
        })
    }


  return (
    <div>
        <h1>Talabalar</h1>

        <div>
            <button onClick={()=>setshowPost(true)}>Qo'shish+</button>
        </div>

        <input type="text" value={search} placeholder='Search' onChange={(e)=>setSearch(e.target.value)}/>

        <table border={1}>

<tbody>
            <tr>
                <td>ID</td>
                <td>Ism</td>
                <td>Yosh</td>
                <td>Kurs</td>
            </tr>
            {data.filter((item)=>{
        return item.ism.toLowerCase().includes(search.toLowerCase())
    }).map((item)=>{
                return (
                    <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.ism}</td>
                        <td>{item.yosh}</td>
                        <td>{item.kurs}</td>
                        <td><button onClick={()=>deleteStudent(item.id)}>Delete</button></td>
                        <td><button onClick={()=>{editStudent(item)}}>Edit</button></td>
                    </tr>
                )
                })}
            </tbody>
        </table>
    { showEdit && <form className="modal">
          <input type="text" value={talaba.ism}  placeholder='Ism' onChange={(e)=>{setTalaba({ism: e.target.value, yosh: talaba.yosh, kurs: talaba.kurs, id: talaba.id})}}/>
          <input type="number" value={Number(talaba.yosh)}  placeholder='Yosh' onChange={(e)=>{setTalaba({yosh: e.target.value, kurs: talaba.kurs, ism: talaba.ism, id: talaba.id })}}/>
          <input type="text" value={talaba.kurs}  placeholder='Kurs' onChange={(e)=>{setTalaba({kurs: e.target.value, ism: talaba.ism, yosh: talaba.yosh, id: talaba.id})}}/>
          <button onClick={()=>editSave()} >Change</button>
          <button>Close</button>
        </form>
    }

{showPost && <form className="modal">
    <input type="text"  placeholder='Ism' onChange={(e)=>{setNewTalaba({...newTalaba, ism:e.target.value})}} />
    <input type="number"   placeholder='Yosh' onChange={(e)=>{setNewTalaba({...newTalaba, yosh: e.target.value})}} />
    <input type="text"   placeholder='Kurs' onChange={(e)=>{setNewTalaba({...newTalaba, kurs: e.target.value})}} />
    <button onClick={addStudent}>Add</button>
    <button>Close</button>
</form>}

    </div>
  )
}

export default Talabalar