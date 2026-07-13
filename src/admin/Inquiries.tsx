export default function Inquiries() {
  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-semibold">Inquiries</h1>
        <p className="mt-2 text-slate-400">Manage incoming client inquiries.</p>

        <div className="mt-8 overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-800 text-slate-300">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-800">
                <td className="px-4 py-3">Ava Johnson</td>
                <td className="px-4 py-3">ava@example.com</td>
                <td className="px-4 py-3">Website Design</td>
                <td className="px-4 py-3 text-cyan-400">New</td>
              </tr>
              <tr className="border-t border-slate-800">
                <td className="px-4 py-3">Noah Kim</td>
                <td className="px-4 py-3">noah@example.com</td>
                <td className="px-4 py-3">SEO</td>
                <td className="px-4 py-3 text-amber-400">Pending</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
