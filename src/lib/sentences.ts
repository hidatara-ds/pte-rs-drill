import { Difficulty, Sentence } from './types'

const EASY_SENTENCES: Sentence[] = [
  { id: 'e01', text: 'The library opens at nine.', difficulty: 'easy' },
  { id: 'e02', text: 'Please submit your work on time.', difficulty: 'easy' },
  { id: 'e03', text: 'The weather is warm today.', difficulty: 'easy' },
  { id: 'e04', text: 'Bring your card to the exam.', difficulty: 'easy' },
  { id: 'e05', text: 'We serve lunch at noon.', difficulty: 'easy' },
  { id: 'e06', text: 'Park your car in the basement.', difficulty: 'easy' },
  { id: 'e07', text: 'The lecture begins very soon.', difficulty: 'easy' },
  { id: 'e08', text: 'Turn off your phone in class.', difficulty: 'easy' },
  { id: 'e09', text: 'The deadline is next Friday.', difficulty: 'easy' },
  { id: 'e10', text: 'Hot drinks are at the desk.', difficulty: 'easy' },
  { id: 'e11', text: 'The room is on the third floor.', difficulty: 'easy' },
  { id: 'e12', text: 'Submit all reports in print.', difficulty: 'easy' },
  { id: 'e13', text: 'The pool is closed this week.', difficulty: 'easy' },
  { id: 'e14', text: 'Read the text before the test.', difficulty: 'easy' },
  { id: 'e15', text: 'We offer free student services.', difficulty: 'easy' },
  { id: 'e16', text: 'Your card is ready tomorrow.', difficulty: 'easy' },
  { id: 'e17', text: 'The bus stops at the main gate.', difficulty: 'easy' },
  { id: 'e18', text: 'Classes stop for the holiday.', difficulty: 'easy' },
  { id: 'e19', text: 'Exam results are out next week.', difficulty: 'easy' },
  { id: 'e20', text: 'Keep quiet in the reading room.', difficulty: 'easy' },
  { id: 'e21', text: 'Please wear formal clothes today.', difficulty: 'easy' },
  { id: 'e22', text: 'The office is open on Tuesday.', difficulty: 'easy' },
  { id: 'e23', text: 'A fire drill is at two.', difficulty: 'easy' },
  { id: 'e24', text: 'The website is down tonight.', difficulty: 'easy' },
  { id: 'e25', text: 'Save your work very often.', difficulty: 'easy' },
  { id: 'e26', text: 'Finish the project by Monday.', difficulty: 'easy' },
  { id: 'e27', text: 'The new term starts in September.', difficulty: 'easy' },
  { id: 'e28', text: 'Lockers are near the gym.', difficulty: 'easy' },
  { id: 'e29', text: 'Check the board for changes.', difficulty: 'easy' },
  { id: 'e30', text: 'The trial lasts for two days.', difficulty: 'easy' },
]

const MEDIUM_SENTENCES: Sentence[] = [
  { id: 'm01', text: 'Sleep loss affects your academic performance directly.', difficulty: 'medium' },
  { id: 'm02', text: 'Students must join tutorial discussions every week.', difficulty: 'medium' },
  { id: 'm03', text: 'Keep a daily routine during the study period.', difficulty: 'medium' },
  { id: 'm04', text: 'The environment plays a role in plant health.', difficulty: 'medium' },
  { id: 'm05', text: 'New policies will address the changing global climate.', difficulty: 'medium' },
  { id: 'm06', text: 'Economic growth is a challenge for developing units.', difficulty: 'medium' },
  { id: 'm07', text: 'You must show your English skills before starting.', difficulty: 'medium' },
  { id: 'm08', text: 'Modern technology changed how simple businesses operate today.', difficulty: 'medium' },
  { id: 'm09', text: 'Doctors found a new way to treat infections safely.', difficulty: 'medium' },
  { id: 'm10', text: 'The board will review all of your pending reports.', difficulty: 'medium' },
  { id: 'm11', text: 'Growth must balance with proper forest conservation plans.', difficulty: 'medium' },
  { id: 'm12', text: 'The new law controls computer use in public places.', difficulty: 'medium' },
  { id: 'm13', text: 'Different cultures at work build a better team spirit.', difficulty: 'medium' },
  { id: 'm14', text: 'The study results are published in a paper next month.', difficulty: 'medium' },
  { id: 'm15', text: 'Critical thinking is needed throughout your school career.', difficulty: 'medium' },
  { id: 'm16', text: 'The fall in animal numbers threatens our food sources.', difficulty: 'medium' },
  { id: 'm17', text: 'City planners must look at green spaces in new towns.', difficulty: 'medium' },
  { id: 'm18', text: 'Solar power points have reduced our need for raw oil.', difficulty: 'medium' },
  { id: 'm19', text: 'Brain science looks at human memory and fast decisions.', difficulty: 'medium' },
  { id: 'm20', text: 'Digital learning creates changes for both young and old.', difficulty: 'medium' },
  { id: 'm21', text: 'Global teamwork helps to solve complex world problems.', difficulty: 'medium' },
  { id: 'm22', text: 'Past data shows a steady rise in summer temperatures.', difficulty: 'medium' },
  { id: 'm23', text: 'Deep debates about free choice have lasted for ages.', difficulty: 'medium' },
  { id: 'm24', text: 'Recycling models require big shifts in normal daily habits.', difficulty: 'medium' },
  { id: 'm25', text: 'Social media sites changed the flow of news talk.', difficulty: 'medium' },
  { id: 'm26', text: 'The true impact of robots on jobs is highly debated.', difficulty: 'medium' },
  { id: 'm27', text: 'Active students tend to reach a higher success rate.', difficulty: 'medium' },
  { id: 'm28', text: 'Old tools show the site was left during a dry spell.', difficulty: 'medium' },
  { id: 'm29', text: 'Moral rules guide the launch of new software tools.', difficulty: 'medium' },
  { id: 'm30', text: 'The grand prize supports smart students from poorer homes.', difficulty: 'medium' },
]

const HARD_SENTENCES: Sentence[] = [
  { id: 'h01', text: 'Basic science relies heavily on our simple sensory skills and clear logic.', difficulty: 'hard' },
  { id: 'h02', text: 'Large scale economic plans have a deep impact on both local and foreign debt matters.', difficulty: 'hard' },
  { id: 'h03', text: 'The small energy cells play a critical role in human growth and cell death cycles.', difficulty: 'hard' },
  { id: 'h04', text: 'Past history deeply shifts the social and cultural ladders felt in our modern global space.', difficulty: 'hard' },
  { id: 'h05', text: 'The natural loss of heat energy restricts the true power of simple gas engines quickly.', difficulty: 'hard' },
  { id: 'h06', text: 'Current brain studies show early healing might help total recovery through minor mental shifts.', difficulty: 'hard' },
  { id: 'h07', text: 'The fast spread of false news poses serious risks to our public speaking and clear logic.', difficulty: 'hard' },
  { id: 'h08', text: 'Long term health studies outline clear links between young distress and adult burden stages.', difficulty: 'hard' },
  { id: 'h09', text: 'The clear line between mind and matter forces new ideas across human truth standards today.', difficulty: 'hard' },
  { id: 'h10', text: 'Global fights born from tight resource races now shape the plans of many northern countries.', difficulty: 'hard' },
  { id: 'h11', text: 'The chemical mix of a new pill changes its body value and potential drug interactions safely.', difficulty: 'hard' },
  { id: 'h12', text: 'Machine bias inside the testing frames mirrors and worsens prior social flaws within past data.', difficulty: 'hard' },
  { id: 'h13', text: 'The moral push to treat honest folks well clashes loudly with usual legal frameworks today.', difficulty: 'hard' },
  { id: 'h14', text: 'Ancient ice ages caused by rare slight shifts have greatly molded current plant distributions worldwide.', difficulty: 'hard' },
  { id: 'h15', text: 'His famous idea states that social growth springs from the fight between old and new thoughts.', difficulty: 'hard' },
  { id: 'h16', text: 'Global health rules must fix the wide gaps spanning country trial designs and final market laws.', difficulty: 'hard' },
  { id: 'h17', text: 'The self checking setup of his grand proofs showed pure limits inside basic math numbering lines.', difficulty: 'hard' },
  { id: 'h18', text: 'Field studies demand deep public visits to grasp the active social habits framing local meaning.', difficulty: 'hard' },
  { id: 'h19', text: 'The power of big global groups is held back by tight state controls and purely open forms.', difficulty: 'hard' },
  { id: 'h20', text: 'Strange light bonds reject classic ideas of close space events, affecting future secret text plans.', difficulty: 'hard' },
  { id: 'h21', text: 'The human push upon the natural green cycle has caused heavy rot within wet coast life spaces.', difficulty: 'hard' },
  { id: 'h22', text: 'Strict money schemes pushed by world banks have sadly favored hard cuts over strong local care goals.', difficulty: 'hard' },
  { id: 'h23', text: 'The reading loop defines the close link bridging slight text parts and grasping the grand total sense.', difficulty: 'hard' },
  { id: 'h24', text: 'Rock era linking matching old rare shells enables smart tracking spanning wide apart dirty land breaks sharply.', difficulty: 'hard' },
  { id: 'h25', text: 'The exact value of heavy mind models rests firmly upon early views touching fine mental processing details.', difficulty: 'hard' },
  { id: 'h26', text: 'Language facts indicate active code switches aid complex social needs matching both self and casual tone changes.', difficulty: 'hard' },
  { id: 'h27', text: 'The long drawn out chats shaping global weather rules mirror vast stress hiding behind collective fast action calls.', difficulty: 'hard' },
  { id: 'h28', text: 'Immune cell memory driven by fast group growth forms the sharp base saving bodies through strong vaccine routes.', difficulty: 'hard' },
  { id: 'h29', text: 'Random pure noise proves oddly that adding mess inside twisted lines can smartly lift tiny weak sound marks.', difficulty: 'hard' },
  { id: 'h30', text: 'The heavy law debate matching pure rules and natural ways questions whether fair norms ignore raw moral traits safely.', difficulty: 'hard' },
]

const ALL_SENTENCES: Record<Difficulty, Sentence[]> = {
  easy: EASY_SENTENCES,
  medium: MEDIUM_SENTENCES,
  hard: HARD_SENTENCES,
}

/**
 * Pick `count` sentences from the given difficulty pool (no repeats).
 */
export function pickSentences(difficulty: Difficulty, count: number): Sentence[] {
  const pool = [...ALL_SENTENCES[difficulty]]
  // Fisher-Yates shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, Math.min(count, pool.length))
}

export function getAllSentences(difficulty: Difficulty): Sentence[] {
  return ALL_SENTENCES[difficulty]
}
