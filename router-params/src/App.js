import React from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link,
  useParams
} from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import mediaList from "./medialist";

export default function App() {
  //Insert router, links here
  return (
  <Router>
    <div>
      <h2>TV APPS</h2>

      <div className="app-icons" style={{ overflow: "auto", paddingTop: "20px" }}>
      {mediaList.map((app, index) => (
      <Link key={index} to={`/app/${app.name}`}>
        <img
        src={app.url}
        alt={app.name}
        className={app.className}
        />
        </Link>
      ))}
      </div>
      <Switch>
        <Route path="/app/:id" component={Child} />
        </Switch>
    </div>
  </Router>
  );

}

function Child() {

  // Below this comment, there's one major key script missing
  const { id } = useParams();

  return (
    <div className="text-center mt-5">
      <h3>You Selected:<span>{id}</span></h3>
    </div>
  );
}
