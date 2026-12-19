
import { createRoot } from 'react-dom/client'
import './index.css'
import Apprauter from './Approute/Appraoute.jsx'
import Mystore from './contex/Mystore.jsx'
import { ToastContainer, toast } from 'react-toastify';
createRoot(document.getElementById('root')).render(

   <Mystore>
      <Apprauter/>
      <ToastContainer />
   </Mystore>
    
 ,
)
