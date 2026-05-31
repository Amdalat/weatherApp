import Header from "./components/Header"
import TransCards from "./components/Transcards"
import Dropdown from "./components/Dropdown"

function App() {
  const current = [
    {head:"BERLIN, DE", subhead: `Today, 13 May`},
    {head:"BERLIN, DE", subhead: `Today, 13 May`},
    {}
  ]

  const conditions = [
    {head:"Real Feel", subhead:"5'C", iconn:"t"},
    {head:"Wind", subhead:"3.09 m/s", iconn:"w"},
    {head:"Clouds", subhead:"75 %", iconn:"c"},
    {head:"Humidity", subhead:"91 %", iconn:"h"}
  ]
  
  const today = [
    {head:"06:00", subhead: `9'C`},
    {head:"09:00", subhead: `10'C`},
    {head:"12:00", subhead: `12'C`},
    {head:"15:00", subhead: `14'C`},
    {head:"18:00", subhead: `13'C`},
    {head:"21:00", subhead: `11'C`},
  ]

  const options = ["a", "b", "c", "d", "e"]

  return (
    <div>
      <Header/>

      <Dropdown opts={options}/>

      <div className="bisect">
        <div style={{ display:"flex", flexDirection:"column", gap:"26px" }}>
          <TransCards head="CURRENT WEATHER" info={current} cardtype="stc"/>
          <TransCards head="AIR CONDITIONS" info={conditions} cardtype="rstc"/>
          <TransCards head="TODAY'S FORECAST" subhead="6 available forecasts" info={today} cardtype="htc"/>
        </div>

        <div>
          <TransCards head="WEEKLY FORECAST" info={today} cardtype="ic"/>
        </div>    
      </div>
      
    </div>
  )
}

export default App