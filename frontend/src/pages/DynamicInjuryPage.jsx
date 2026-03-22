import { useParams } from "react-router-dom";
import { pageContent } from "../data/pageContent";
import InjuryLayout from "../Layout/InjuryLayout";

const DynamicInjuryPage = () => {

  const { category, slug } = useParams();

  const data = pageContent[slug];

  if (!data) return <div>Page Not Found</div>;

  return <InjuryLayout data={data} />;
};

export default DynamicInjuryPage;