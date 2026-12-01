import { tools } from "../data/portfolio";
import TechStack from "./TechStack";

export default function Tools() {
  return (
    <div className="tools-group">
      <h3>Tools</h3>
      <TechStack items={tools.map((tool) => tool.name)} />
    </div>
  );
}
