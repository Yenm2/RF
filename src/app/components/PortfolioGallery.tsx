export function PortfolioGallery() {
  const projects = [
    {
      before: 'https://images.unsplash.com/photo-1580398563236-af0b050cf4bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbW9vdGglMjBkcnl3YWxsJTIwZmluaXNoJTIwdGV4dHVyZXxlbnwxfHx8fDE3NzU0NDM3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1772567732963-485f8f03f444?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxpbnRlcmlvciUyMHdhbGwlMjBwYWludGluZyUyMHJlc2lkZW50aWFsfGVufDF8fHx8MTc3NTQ0MzcyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Modern Living Room Finish'
    },
    {
      before: 'https://images.unsplash.com/photo-1579852160223-476cfa7ffab9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxzbW9vdGglMjBkcnl3YWxsJTIwZmluaXNoJTIwdGV4dHVyZXxlbnwxfHx8fDE3NzU0NDM3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1771328756051-dff10c3feaab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxpbnRlcmlvciUyMHdhbGwlMjBwYWludGluZyUyMHJlc2lkZW50aWFsfGVufDF8fHx8MTc3NTQ0MzcyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Bedroom Paint & Finish'
    },
    {
      before: 'https://images.unsplash.com/photo-1551646857-4e2c2966e161?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxzbW9vdGglMjBkcnl3YWxsJTIwZmluaXNoJTIwdGV4dHVyZXxlbnwxfHx8fDE3NzU0NDM3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1668911491756-efb778ca35a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxpbnRlcmlvciUyMHdhbGwlMjBwYWludGluZyUyMHJlc2lkZW50aWFsfGVufDF8fHx8MTc3NTQ0MzcyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Commercial Interior'
    },
    {
      before: 'https://images.unsplash.com/photo-1710580889696-7b9b2f8f8d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzbW9vdGglMjBkcnl3YWxsJTIwZmluaXNoJTIwdGV4dHVyZXxlbnwxfHx8fDE3NzU0NDM3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1769140771440-e691bc16bf8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxpbnRlcmlvciUyMHdhbGwlMjBwYWludGluZyUyMHJlc2lkZW50aWFsfGVufDF8fHx8MTc3NTQ0MzcyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Dining Room Transformation'
    }
  ];

  return (
    <div>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl text-gray-900 mb-4">Before & After</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See the quality of our work in action
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden rounded-xl shadow-lg">
                <div className="grid grid-cols-2">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.before}
                      alt="Before"
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-gray-900/80 text-white px-3 py-1 rounded">
                      Before
                    </div>
                  </div>
                  <div className="relative overflow-hidden">
                    <img
                      src={project.after}
                      alt="After"
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-[#ef4444] text-white px-3 py-1 rounded">
                      After
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-gray-700">{project.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
