import EntryCard from './EntryCard';

const EntryList = ({ entries, loadEntries }) => {
  return (
    <section>
      <h2>Past Entries</h2>
      <ul className="entry-list">
        {entries.map((entry) => <EntryCard key={entry.id} loadEntries={loadEntries} entry={entry} title={entry.title} date={entry.date} mood={entry.mood} content={entry.content} />)}
      </ul>
    </section>
  );
};

export default EntryList;
