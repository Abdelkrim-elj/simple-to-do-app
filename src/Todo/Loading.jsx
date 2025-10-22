import { AiOutlineLoading3Quarters } from "react-icons/ai";

export default function Loading({speed=1,h=50,w=50,loadingState}){
    const laodingStyle = {
        animation: `spin ${speed}s linear infinite`,
        height:`${h}px`,
        width:`${w}px`,
        color:'lightblue'
    }
    return (
        loadingState && (
          <div className="d-flex justify-content-center align-items-center position-fixed top-0 start-0 w-100 h-100 bg-secondary opacity-75">
            <AiOutlineLoading3Quarters style={laodingStyle} />
            <style>
              {`
                @keyframes spin {
                  from { transform: rotate(0deg); }
                  to { transform: rotate(360deg); }
                }
              `}
            </style>
          </div>
        )
      );
           
}