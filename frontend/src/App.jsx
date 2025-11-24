import {
  RouterProvider,
  createBrowserRouter,
  Navigate,
} from "react-router-dom";
import { KlinikaProvider } from "./context/KlinikaContext";

import LandingPage from "./features/landingPage/LandingPage";
import Root from "./features/root/Root";
import OsnovnaSredstva from "./features/osnovnaSredstva/OsnovnaSredstva";
import Zahtjevi from "./features/zahtjevi/Zahtjevi";
import Istorija from "./features/istorija/Istorija";
import Statistika from "./features/statistika/Statistika";

import NajvecaAmortiozanaVrijednost from "./features/statistika/components/NajvecaAmortiozanaVrijednost";
import NajvecaNabavnaCijena from "./features/statistika/components/NajvecaNabavnaCijena";
import NajvecaKolicinaSredstva from "./features/statistika/components/NajvecaKolicinaSredstva";
import BrojIstorijePoKlinici from "./features/statistika/components/BrojIstorijePoKlinici";
import UkupanBrojStatusa from "./features/statistika/components/UkupanBrojStatusa";

import "./App.css";

import {
  loadIstorija,
  loadKolicina,
  loadNabavna,
  loadStatus,
} from "./loaders/statistikaLoaders";

const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  {
    element: <Root />,
    children: [
      { path: ":grupaId/osnovna-sredstva", element: <OsnovnaSredstva /> },
      { path: ":grupaId/zahtjevi", element: <Zahtjevi /> },
      { path: ":grupaId/istorija", element: <Istorija /> },

      {
        path: ":grupaId/statistika/*",
        element: <Statistika />,
        children: [
          { index: true, element: <Navigate to="amortizovana" replace /> },
          { path: "amortizovana", element: <NajvecaAmortiozanaVrijednost /> },
          {
            path: "nabavna",
            loader: loadNabavna,
            element: <NajvecaNabavnaCijena />,
          },

          {
            path: "istorija",
            loader: loadIstorija,
            element: <BrojIstorijePoKlinici />,
          },

          {
            path: "dostupnost_sredstava",
            loader: loadStatus,
            element: <UkupanBrojStatusa />,
          },

          {
            path: "kolicina",
            loader: loadKolicina,
            element: <NajvecaKolicinaSredstva />,
          },
        ],
      },
    ],
  },
]);

const App = () => {
  return (
    <KlinikaProvider>
      <RouterProvider router={router} />
    </KlinikaProvider>
  );
};

export default App;
