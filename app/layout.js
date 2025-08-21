import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar";
import "./globals.css";
import { ProviderStore } from "./rtk/store";

export const metadata = {
  title: {
    template: "%s / The Market",
    default: "Welcome / The Market",
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ToastContainer position="top-center" />
        <ProviderStore>
          <Navbar />
          <main>{children}</main>
        </ProviderStore>
      </body>
    </html>
  );
}
