/* Baklava · Agent registry
 * Her ajan bu nesneye kendini ekler: AGENT_DETAILS[id] = {...}
 * Faz 2'de her dosyaya gerçek implementasyon eklenecek (run, fetch vs.)
 */

const AGENT_DETAILS = {};

/* Yardımcılar — her ajan dosyasında kullanılır */
const K = (label,value,delta,tone='pos') => ({label,value,delta,tone});
const C = (label,prompt) => ({label,prompt});
const H = (time,action,result,status='done') => ({time,action,result,status});
const W = (type,title,data) => ({type,title,data});
