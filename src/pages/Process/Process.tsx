import PageIntro from "../../components/common/PageIntro";
import SchoolsSubnav from "../../components/common/SchoolsSubnav";
import { schoolMethodIntro } from "../../data/schoolMethod";
import ApproachContent from "./ApproachContent";
import "../Schools/school-tabs.css";

export default function Process() {
  return <div className="school-approach-page">
    <PageIntro eyebrow="Notre approche" {...schoolMethodIntro}><SchoolsSubnav /></PageIntro>
    <ApproachContent />
  </div>;
}
