const information = document.getElementById('info')
console.log(window.versions)
information.innerText = `This app is using Chrome (v${window.versions.chrome()})
Node.js (v${versions.electron()})`

const func = async ()=>{
    const response = await window.versions.ping()
  console.log(response) // prints out 'pong'
}
func()