import Hello from '@/components/Hello';
import UserCard from '@/components/UserCard';
import Counter from '@/components/Counter';

export default function Home() {
  return (
    <div className="space-y-16">
      <Hello />

      <section>
        <h2 className="text-3xl font-bold text-center mb-10 text-white">Members</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          <UserCard 
          name="Benjamin Netanyahu" 
          role="Frontend Lead" 
          avatarUrl ="https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Benjamin_Netanyahu%2C_February_2023.jpg/960px-Benjamin_Netanyahu%2C_February_2023.jpg"
          />
          <UserCard 
            name="Lebron James" 
            role="Lakers" 
            avatarUrl="https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png" 
          />
          <UserCard name="Maria Santos" role="Backend Engineer" />
        </div>
      </section>

      <section>
        <Counter />
      </section>
    </div>
  );
}