// import { createContext,useContext , useState, useEffect} from "react";

// export const SiteContext = createContext();
// const [siteInfo, setSiteInfo] = useState(null);

//  async function fetchSiteInfo(){
//      try {
//         const response = await fetch("/data/post.json");
//         const postsData = await response.json();
//         setSiteInfo(postsData);
//       } catch {
//        console.error("Failed to load site info");
//       }
//   }

//   useEffect(() => {
//     fetchSiteInfo();
//   }, []);

// export function SiteProvider({ children }) {

//   return (
//     <SiteContext.Provider value={{ siteInfo, setSiteInfo }}>
//       {children}
//     </SiteContext.Provider>
//   );
// }
// export function useSite() {
//   return useContext(SiteContext);
// }