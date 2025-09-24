import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import Newsletter from "@/components/Newsletter"

const MdxLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Navbar />
      <div>
        {children}
        <Newsletter />
      </div>
      <Footer />
    </div>
  )
}

export default MdxLayout