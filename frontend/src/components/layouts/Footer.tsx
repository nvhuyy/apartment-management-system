const buildingName = 'Green Home'

export default function Footer() {
    return (
        <footer className="bg-amber-950 text-white pt-4 pb-1">
            <div className="max-w-screen-xl mx-auto px-4 grid md:grid-cols-4 gap-8">
                <h3 className="text-2xl font-bold col-span-3">{buildingName}</h3>

                <div>
                    <h4 className="text-lg font-semibold">Liên hệ</h4>
                    <p className="text-sm">Email: info@abc.com</p>
                    <p className="text-sm">SĐT: +84 123 456 789</p>
                </div>
            </div>

            <div className="border-t border-amber-900 mt-2 pt-1 text-center text-sm">
                <p>&copy; 2026 {buildingName}. All rights reserved.</p>
            </div>
        </footer>
    );
}