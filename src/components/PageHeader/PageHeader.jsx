import Navbar from "../Header/Header";
import HeaderBanner from "../HeaderBanner/HeaderBanner";

const PageHeader = ({ title, breadcrumb, backgroundImage , heading}) => {
  return (
    <>
      <Navbar />

      <HeaderBanner
        title={title}
        breadcrumb={breadcrumb}
        backgroundImage={backgroundImage}
        heading={heading}
      />
    </>
  );
};

export default PageHeader;
