import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

// HESI A2 Anatomy & Physiology Practice 4 - Reproductive, Urinary, and Endocrine Systems
const practice4Questions = [
  {
    question: "Which hormone is produced by the ovaries?",
    options: ["Testosterone", "Estrogen", "Growth hormone", "Insulin"],
    correct: 1,
    explanation: "Estrogen is the primary female sex hormone produced by the ovaries, regulating the menstrual cycle and secondary sex characteristics."
  },
  {
    question: "What is the functional unit of the kidney?",
    options: ["Glomerulus", "Nephron", "Ureter", "Renal pelvis"],
    correct: 1,
    explanation: "The nephron is the functional unit of the kidney, consisting of a glomerulus and tubule system that filters blood and produces urine."
  },
  {
    question: "Which gland produces growth hormone?",
    options: ["Thyroid", "Adrenal", "Pituitary", "Pancreas"],
    correct: 2,
    explanation: "The anterior pituitary gland produces growth hormone, which regulates growth and metabolism."
  },
  {
    question: "Where does fertilization typically occur?",
    options: ["Ovary", "Uterus", "Fallopian tube", "Vagina"],
    correct: 2,
    explanation: "Fertilization typically occurs in the fallopian tube (oviduct) where the sperm meets the egg."
  },
  {
    question: "Which hormone regulates blood calcium levels?",
    options: ["Insulin", "Thyroxine", "Parathyroid hormone", "Cortisol"],
    correct: 2,
    explanation: "Parathyroid hormone (PTH) regulates blood calcium levels by stimulating calcium release from bones and absorption in intestines."
  },
  {
    question: "What structure stores urine?",
    options: ["Kidney", "Ureter", "Bladder", "Urethra"],
    correct: 2,
    explanation: "The bladder is a muscular sac that stores urine until it is expelled from the body."
  },
  {
    question: "Which hormone is produced by the testes?",
    options: ["Estrogen", "Progesterone", "Testosterone", "Prolactin"],
    correct: 2,
    explanation: "Testosterone is the primary male sex hormone produced by the testes, responsible for male characteristics and sperm production."
  },
  {
    question: "What is the master gland of the endocrine system?",
    options: ["Thyroid", "Adrenal", "Pituitary", "Pancreas"],
    correct: 2,
    explanation: "The pituitary gland is called the master gland because it controls other endocrine glands through hormone secretion."
  },
  {
    question: "Which structure transports urine from kidneys to bladder?",
    options: ["Urethra", "Ureter", "Renal pelvis", "Collecting duct"],
    correct: 1,
    explanation: "The ureters are tubes that transport urine from the kidneys to the bladder via peristaltic contractions."
  },
  {
    question: "What hormone is produced during pregnancy to maintain the uterine lining?",
    options: ["Estrogen", "Progesterone", "FSH", "LH"],
    correct: 1,
    explanation: "Progesterone maintains the uterine lining during pregnancy and prevents menstruation."
  },
  {
    question: "Which part of the adrenal gland produces cortisol?",
    options: ["Adrenal medulla", "Adrenal cortex", "Adrenal capsule", "Adrenal hilum"],
    correct: 1,
    explanation: "The adrenal cortex produces cortisol, a stress hormone that regulates metabolism and immune response."
  },
  {
    question: "What is the tube that carries urine out of the body?",
    options: ["Ureter", "Urethra", "Renal pelvis", "Collecting duct"],
    correct: 1,
    explanation: "The urethra is the tube that carries urine from the bladder to outside the body."
  },
  {
    question: "Which hormone stimulates ovulation?",
    options: ["FSH", "LH", "Estrogen", "Progesterone"],
    correct: 1,
    explanation: "Luteinizing hormone (LH) triggers ovulation by causing the mature follicle to release the egg."
  },
  {
    question: "What hormone lowers blood glucose levels?",
    options: ["Glucagon", "Insulin", "Cortisol", "Epinephrine"],
    correct: 1,
    explanation: "Insulin lowers blood glucose levels by facilitating glucose uptake into cells and promoting glucose storage."
  },
  {
    question: "Which process removes waste from blood in the kidneys?",
    options: ["Secretion", "Reabsorption", "Filtration", "Excretion"],
    correct: 2,
    explanation: "Filtration in the glomerulus removes waste products and excess substances from the blood to form urine."
  },
  {
    question: "Where are sperm produced?",
    options: ["Epididymis", "Vas deferens", "Seminiferous tubules", "Prostate gland"],
    correct: 2,
    explanation: "Sperm are produced in the seminiferous tubules within the testes through the process of spermatogenesis."
  },
  {
    question: "Which hormone increases blood glucose levels?",
    options: ["Insulin", "Glucagon", "Cortisol", "Thyroxine"],
    correct: 1,
    explanation: "Glucagon increases blood glucose levels by stimulating glycogen breakdown and glucose production in the liver."
  },
  {
    question: "What structure implants in the uterine wall during pregnancy?",
    options: ["Zygote", "Morula", "Blastocyst", "Gastrula"],
    correct: 2,
    explanation: "The blastocyst implants in the uterine wall (endometrium) about 6-7 days after fertilization."
  },
  {
    question: "Which gland produces melatonin?",
    options: ["Thyroid", "Pituitary", "Pineal", "Adrenal"],
    correct: 2,
    explanation: "The pineal gland produces melatonin, which regulates sleep-wake cycles and circadian rhythms."
  },
  {
    question: "What is the normal pH range of urine?",
    options: ["1.0-3.0", "4.5-8.0", "9.0-11.0", "12.0-14.0"],
    correct: 1,
    explanation: "Normal urine pH ranges from 4.5-8.0, with an average of about 6.0, reflecting the kidney's role in acid-base balance."
  },
  {
    question: "Which hormone prepares the mammary glands for milk production?",
    options: ["Estrogen", "Progesterone", "Prolactin", "Oxytocin"],
    correct: 2,
    explanation: "Prolactin stimulates milk production in the mammary glands during and after pregnancy."
  },
  {
    question: "What structure connects the fetus to the placenta?",
    options: ["Amnion", "Chorion", "Umbilical cord", "Yolk sac"],
    correct: 2,
    explanation: "The umbilical cord connects the fetus to the placenta, allowing nutrient and waste exchange."
  },
  {
    question: "Which hormone is known as the stress hormone?",
    options: ["Insulin", "Thyroxine", "Cortisol", "Growth hormone"],
    correct: 2,
    explanation: "Cortisol is called the stress hormone because it's released during stress and helps the body respond to stressful situations."
  },
  {
    question: "Where does sperm maturation occur?",
    options: ["Seminiferous tubules", "Epididymis", "Vas deferens", "Prostate"],
    correct: 1,
    explanation: "Sperm maturation occurs in the epididymis, where sperm gain motility and the ability to fertilize."
  },
  {
    question: "Which hormone regulates metabolic rate?",
    options: ["Insulin", "Cortisol", "Thyroxine", "Growth hormone"],
    correct: 2,
    explanation: "Thyroxine (T4) and triiodothyronine (T3) produced by the thyroid gland regulate metabolic rate."
  },
  {
    question: "What is the source of human chorionic gonadotropin (hCG)?",
    options: ["Ovary", "Placenta", "Pituitary", "Uterus"],
    correct: 1,
    explanation: "hCG is produced by the placenta during pregnancy and maintains progesterone production."
  },
  {
    question: "Which structure regulates the diameter of the pupil?",
    options: ["Lens", "Cornea", "Iris", "Retina"],
    correct: 2,
    explanation: "The iris contains muscles that contract or relax to change pupil diameter and control light entry."
  },
  {
    question: "What hormone causes uterine contractions during labor?",
    options: ["Estrogen", "Progesterone", "Prolactin", "Oxytocin"],
    correct: 3,
    explanation: "Oxytocin causes strong uterine contractions during labor and stimulates milk ejection during breastfeeding."
  },
  {
    question: "Which part of the nephron is responsible for concentrating urine?",
    options: ["Glomerulus", "Proximal tubule", "Loop of Henle", "Distal tubule"],
    correct: 2,
    explanation: "The Loop of Henle creates a concentration gradient that allows the kidney to concentrate urine and conserve water."
  },
  {
    question: "What is the primary male reproductive organ?",
    options: ["Penis", "Prostate", "Testes", "Scrotum"],
    correct: 2,
    explanation: "The testes are the primary male reproductive organs, producing sperm and testosterone."
  },
  {
    question: "Which hormone is produced by the placenta?",
    options: ["Insulin", "hCG", "Growth hormone", "Thyroid hormone"],
    correct: 1,
    explanation: "Human chorionic gonadotropin (hCG) is produced by the placenta and detected in pregnancy tests."
  },
  {
    question: "What controls the release of hormones from the pituitary gland?",
    options: ["Thalamus", "Hypothalamus", "Cerebellum", "Medulla"],
    correct: 1,
    explanation: "The hypothalamus controls hormone release from the pituitary through releasing and inhibiting hormones."
  },
  {
    question: "Which structure stores mature eggs?",
    options: ["Uterus", "Fallopian tube", "Ovarian follicle", "Cervix"],
    correct: 2,
    explanation: "Ovarian follicles contain and mature eggs until ovulation releases them into the fallopian tube."
  },
  {
    question: "What hormone is released in response to low blood calcium?",
    options: ["Calcitonin", "Parathyroid hormone", "Insulin", "Cortisol"],
    correct: 1,
    explanation: "Parathyroid hormone is released when blood calcium is low to increase calcium levels."
  },
  {
    question: "Which gland produces insulin?",
    options: ["Liver", "Kidney", "Pancreas", "Adrenal"],
    correct: 2,
    explanation: "The pancreas produces insulin in specialized cells called beta cells within the islets of Langerhans."
  },
  {
    question: "What is the female reproductive cycle called?",
    options: ["Ovarian cycle", "Menstrual cycle", "Luteal cycle", "Follicular cycle"],
    correct: 1,
    explanation: "The menstrual cycle refers to the monthly reproductive cycle in females involving hormone changes and ovulation."
  },
  {
    question: "Which hormone inhibits the production of urine?",
    options: ["Insulin", "ADH", "Aldosterone", "Cortisol"],
    correct: 1,
    explanation: "Antidiuretic hormone (ADH) reduces urine production by increasing water reabsorption in the kidneys."
  },
  {
    question: "Where does implantation occur?",
    options: ["Ovary", "Fallopian tube", "Endometrium", "Cervix"],
    correct: 2,
    explanation: "Implantation occurs in the endometrium (uterine lining) where the blastocyst embeds and develops."
  },
  {
    question: "Which hormone stimulates milk ejection?",
    options: ["Prolactin", "Oxytocin", "Estrogen", "Progesterone"],
    correct: 1,
    explanation: "Oxytocin stimulates milk ejection (let-down reflex) from the mammary glands during breastfeeding."
  },
  {
    question: "What is the most abundant component of urine?",
    options: ["Urea", "Water", "Creatinine", "Sodium"],
    correct: 1,
    explanation: "Water makes up about 95% of urine, with the remaining 5% consisting of dissolved waste products."
  },
  {
    question: "Which structure produces progesterone after ovulation?",
    options: ["Follicle", "Corpus luteum", "Endometrium", "Cervix"],
    correct: 1,
    explanation: "The corpus luteum forms from the ruptured follicle after ovulation and produces progesterone."
  },
  {
    question: "What hormone regulates sodium balance in the body?",
    options: ["Insulin", "Aldosterone", "Cortisol", "Growth hormone"],
    correct: 1,
    explanation: "Aldosterone regulates sodium and potassium balance by controlling their reabsorption in the kidneys."
  }
];

async function uploadPractice4() {
  const topicId = 'hesi-a2-anatomy-physiology-practice-4';
  const topicName = 'HESI A2 Anatomy & Physiology Practice 4';
  
  // Delete existing questions for this topic
  await sql`DELETE FROM questions WHERE topic_id = ${topicId}`;
  
  for (const q of practice4Questions) {
    await sql`
      INSERT INTO questions (
        topic_id, 
        topic_name, 
        question_text, 
        options, 
        correct_answer, 
        explanation,
        category,
        difficulty
      ) VALUES (
        ${topicId}, 
        ${topicName}, 
        ${q.question}, 
        ${JSON.stringify(q.options)}, 
        ${q.correct.toString()}, 
        ${q.explanation},
        'HESI A2 Anatomy & Physiology',
        'Hard'
      )
    `;
  }
  
  console.log(`Successfully uploaded ${practice4Questions.length} questions for ${topicName}`);
}

uploadPractice4().catch(console.error);