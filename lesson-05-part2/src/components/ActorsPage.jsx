import ActorList from "./ActorList.jsx";
import ActorsToolbar from "./ActorsToolbar.jsx";
import { actors } from "../data/actors.js";
import { useState } from "react";


function ActorsPage() {
    const [query, setQuery] = useState("");
    const text =query.trim().toLowerCase();
    let shownActors =actors;
    if(text!=="")
    {

      shownActors = shownActors.filter(actor =>
        actor.name.toLowerCase().includes(text),
      );
    
    }
    shownActors = [...shownActors].sort((a,b)=>a.name.localeCompare(b.name));
   
  const popular =actors.filter(actor => actor.popularity>=90)
  return (
    <>
      <section className="page__intro">
        <h1>השחקנים</h1>
        <p>מי משחק בסרטים שבקטלוג שלנו.</p>
      </section>
      <ActorList title="שחקנים פופולריים" actors={popular}/>
      <div className="toolbar">
        <ActorsToolbar query={query} onQueryChange={setQuery}/>
        <button className="btn">רק זוכי אוסקר</button>
      </div>

      <ActorList title="כל השחקנים" actors={shownActors} />
      
    </>
  );
}

export default ActorsPage;
