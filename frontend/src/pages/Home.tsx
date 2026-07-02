const buildingName = "Green Home"

export default function Home() {
    return (
        <div
            className="flex flex-col items-center justify-center h-screen bg-cover bg-center"
            style={{ backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLrBFNT9-Zg0_dCoM60QibDlyDwBNjqFvC6d1J58eDSA&s=10')" }}
        >
            <div className="bg-white bg-opacity-0 p-8 rounded-lg text-center">
                <h1 className="text-4xl font-bold mb-4">Chung cư {buildingName}</h1>
                <p className="text-lg">📞 LH quản lý: <strong>0987 654 321</strong> </p>
            </div>
        </div>
    )
}