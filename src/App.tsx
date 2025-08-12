import DataView from "./components/dataView"
import SortScreen from "./components/sortScreen"
import TabView from "./components/tabView"



function App() {
  const dataTable = [
    {
      id: "1",
      title: "4º Hokage Minato Namikaze",
      url: "https://i1.wp.com/gameswfu.net/gpj_p_ustuj-dog-rednuht-gniylf-nagnesar-ezakeman-otanim-oturan_b_60_b_3202_b_sdaolpu_b_tnetnoc-pw_b_sserpdrow_b_moc_p_segamitnaremag_p_0citats_b__b__p2_sv2imgr.jpeg",
      rate: <span>⭐⭐⭐⭐⭐</span>,
      price: "10.00",
      icon: <span>🎬</span>
    },
    {
      id: "2",
      title: "Satoru Gojo",
      url: "https://cdna.artstation.com/p/assets/images/images/058/570/754/large/louis-deniaud-satoru4.jpg?1674487442",
      rate: <span>⭐⭐⭐⭐</span>,
      price: "8.00",
      icon: <span>🎬</span>
    },
    {
      id: "3",
      title: "Solo Leveling Sung Jin-Woo",
      url: "https://assets.gamearena.gg/wp-content/uploads/2024/09/16102620/filters_quality95formatwebp-1-1.webp",
      rate: <span>⭐⭐⭐⭐⭐</span>,
      price: "10.00",
      icon: <span>🎬</span>
    },
    {
      id: "4",
      title: "Goku Instincto Superior",
      url: "https://tse4.mm.bing.net/th/id/OIP.cY-k6twh1qaeQqM8nwiURAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
      rate: <span>⭐⭐⭐⭐</span>,
      price: "8.00",
      icon: <span>🎬</span>
    }
  ];

  return (
    <div className="flex items-center justify-center h-screen bg-blue-200">
      <div className="w-[90%] min-h-[700px] bg-white p-8 rounded-lg shadow-lg">
        <TabView
          tabs={[
            { id: "tab1", title: "Sorteador", content: <SortScreen /> },
            { id: "tab2", title: "Data View", content: <DataView dataTable={dataTable} /> },
          ]}
        />
      </div>
    </div>
  )
}

export default App
