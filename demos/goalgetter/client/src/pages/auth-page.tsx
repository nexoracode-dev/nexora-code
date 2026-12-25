import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useTranslation } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, HandHeart, Building2, Users, Target } from 'lucide-react';
import authBg from '@assets/generated_images/Architectural_login_background_68aaeb0c.png';

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email is required'),
  university: z.string().min(1, 'University selection is required'),
});

// Saudi Universities and Institutions
const saudiUniversities = [
  // Government Universities
  { value: 'ksu', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ظ…ظ„ظƒ ط³ط¹ظˆط¯ - King Saud University' },
  { value: 'kau', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ظ…ظ„ظƒ ط¹ط¨ط¯ ط§ظ„ط¹ط²ظٹط² - King Abdulaziz University' },
  { value: 'kfupm', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ظ…ظ„ظƒ ظپظ‡ط¯ ظ„ظ„ط¨طھط±ظˆظ„ ظˆط§ظ„ظ…ط¹ط§ط¯ظ† - KFUPM' },
  { value: 'kfu', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ظ…ظ„ظƒ ظپظٹطµظ„ - King Faisal University' },
  { value: 'kkau', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ظ…ظ„ظƒ ط®ط§ظ„ط¯ - King Khalid University' },
  { value: 'kku', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ظ…ظ„ظƒ ط®ط§ظ„ط¯ - King Khalid University' },
  { value: 'iu', label: 'ط§ظ„ط¬ط§ظ…ط¹ط© ط§ظ„ط¥ط³ظ„ط§ظ…ظٹط© ط¨ط§ظ„ظ…ط¯ظٹظ†ط© ط§ظ„ظ…ظ†ظˆط±ط© - Islamic University' },
  { value: 'imsiu', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ط¥ظ…ط§ظ… ظ…ط­ظ…ط¯ ط¨ظ† ط³ط¹ظˆط¯ ط§ظ„ط¥ط³ظ„ط§ظ…ظٹط© - Imam Muhammad bin Saud Islamic University' },
  { value: 'umm_alqura', label: 'ط¬ط§ظ…ط¹ط© ط£ظ… ط§ظ„ظ‚ط±ظ‰ - Umm Al-Qura University' },
  { value: 'taibah', label: 'ط¬ط§ظ…ط¹ط© ط·ظٹط¨ط© - Taibah University' },
  { value: 'qassim', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ظ‚طµظٹظ… - Qassim University' },
  { value: 'taif', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ط·ط§ط¦ظپ - Taif University' },
  { value: 'jazan', label: 'ط¬ط§ظ…ط¹ط© ط¬ط§ط²ط§ظ† - Jazan University' },
  { value: 'hail', label: 'ط¬ط§ظ…ط¹ط© ط­ط§ط¦ظ„ - University of Hail' },
  { value: 'tabuk', label: 'ط¬ط§ظ…ط¹ط© طھط¨ظˆظƒ - University of Tabuk' },
  { value: 'najran', label: 'ط¬ط§ظ…ط¹ط© ظ†ط¬ط±ط§ظ† - Najran University' },
  { value: 'baha', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ط¨ط§ط­ط© - Al-Baha University' },
  { value: 'jouf', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ط¬ظˆظپ - Al-Jouf University' },
  { value: 'northern_border', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ط­ط¯ظˆط¯ ط§ظ„ط´ظ…ط§ظ„ظٹط© - Northern Border University' },
  { value: 'princess_nora', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ط£ظ…ظٹط±ط© ظ†ظˆط±ط§ ط¨ظ†طھ ط¹ط¨ط¯ ط§ظ„ط±ط­ظ…ظ† - Princess Nourah University' },
  { value: 'saudi_electronic', label: 'ط§ظ„ط¬ط§ظ…ط¹ط© ط§ظ„ط³ط¹ظˆط¯ظٹط© ط§ظ„ط¥ظ„ظƒطھط±ظˆظ†ظٹط© - Saudi Electronic University' },
  { value: 'shaqra', label: 'ط¬ط§ظ…ط¹ط© ط´ظ‚ط±ط§ط، - Shaqra University' },
  { value: 'majmaah', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ظ…ط¬ظ…ط¹ط© - Majmaah University' },
  { value: 'kaust', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ظ…ظ„ظƒ ط¹ط¨ط¯ ط§ظ„ظ„ظ‡ ظ„ظ„ط¹ظ„ظˆظ… ظˆط§ظ„طھظ‚ظ†ظٹط© - KAUST' },
  { value: 'aou', label: 'ط§ظ„ط¬ط§ظ…ط¹ط© ط§ظ„ط¹ط±ط¨ظٹط© ط§ظ„ظ…ظپطھظˆط­ط© - Arab Open University' },
  
  // Private Universities
  { value: 'alfaisal', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ظپظٹطµظ„ - Alfaisal University' },
  { value: 'effat', label: 'ط¬ط§ظ…ط¹ط© ط¹ظپطھ - Effat University' },
  { value: 'dar_al_hekma', label: 'ط¬ط§ظ…ط¹ط© ط¯ط§ط± ط§ظ„ط­ظƒظ…ط© - Dar Al-Hekma University' },
  { value: 'prince_sultan', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ط£ظ…ظٹط± ط³ظ„ط·ط§ظ† - Prince Sultan University' },
  { value: 'prince_mohammad', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ط£ظ…ظٹط± ظ…ط­ظ…ط¯ ط¨ظ† ظپظ‡ط¯ - Prince Mohammad Bin Fahd University' },
  { value: 'riyadh_colleges', label: 'ظƒظ„ظٹط§طھ ط§ظ„ط±ظٹط§ط¶ - Riyadh Colleges' },
  { value: 'arab_east_colleges', label: 'ظƒظ„ظٹط§طھ ط§ظ„ط´ط±ظ‚ ط§ظ„ط¹ط±ط¨ظٹ - Arab East Colleges' },
  { value: 'almaarefa', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ظ…ط¹ط±ظپط© - Almaarefa University' },
  { value: 'yamamah', label: 'ط¬ط§ظ…ط¹ط© ط§ظ„ظٹظ…ط§ظ…ط© - Yamamah University' },
  { value: 'riyadh_elm', label: 'ط¬ط§ظ…ط¹ط© ط±ظٹط§ط¶ ط§ظ„ط¹ظ„ظ… - Riyadh Elm University' },
  
  // Technical Colleges
  { value: 'tvtc', label: 'ط§ظ„ظ…ط¤ط³ط³ط© ط§ظ„ط¹ط§ظ…ط© ظ„ظ„طھط¯ط±ظٹط¨ ط§ظ„طھظ‚ظ†ظٹ ظˆط§ظ„ظ…ظ‡ظ†ظٹ - TVTC' },
  { value: 'technical_college', label: 'ط§ظ„ظƒظ„ظٹط© ط§ظ„طھظ‚ظ†ظٹط© - Technical College' },
  { value: 'community_college', label: 'ظƒظ„ظٹط§طھ ط§ظ„ظ…ط¬طھظ…ط¹ - Community Colleges' },
  
  // Other Institutions
  { value: 'military_college', label: 'ط§ظ„ظƒظ„ظٹط© ط§ظ„ط­ط±ط¨ظٹط© - Military College' },
  { value: 'security_college', label: 'ظƒظ„ظٹط© ط§ظ„ط£ظ…ظ† - Security College' },
  { value: 'aviation_college', label: 'ظƒظ„ظٹط© ط§ظ„ط·ظٹط±ط§ظ† - Aviation College' },
  { value: 'health_sciences', label: 'ظƒظ„ظٹط§طھ ط§ظ„ط¹ظ„ظˆظ… ط§ظ„طµط­ظٹط© - Health Sciences Colleges' },
];

// Major Saudi Companies, Organizations & Government Entities
const saudiCompanies = [
  // Government Ministries & Entities
  { value: 'moh', label: 'ظˆط²ط§ط±ط© ط§ظ„طµط­ط© - Ministry of Health' },
  { value: 'moe', label: 'ظˆط²ط§ط±ط© ط§ظ„طھط¹ظ„ظٹظ… - Ministry of Education' },
  { value: 'mhrsd', label: 'ظˆط²ط§ط±ط© ط§ظ„ظ…ظˆط§ط±ط¯ ط§ظ„ط¨ط´ط±ظٹط© ظˆط§ظ„طھظ†ظ…ظٹط© ط§ظ„ط§ط¬طھظ…ط§ط¹ظٹط© - MHRSD' },
  { value: 'mci', label: 'ظˆط²ط§ط±ط© ط§ظ„طھط¬ط§ط±ط© ظˆط§ظ„ط§ط³طھط«ظ…ط§ط± - Ministry of Commerce and Investment' },
  { value: 'mewa', label: 'ظˆط²ط§ط±ط© ط§ظ„ط¨ظٹط¦ط© ظˆط§ظ„ظ…ظٹط§ظ‡ ظˆط§ظ„ط²ط±ط§ط¹ط© - MEWA' },
  { value: 'mof', label: 'ظˆط²ط§ط±ط© ط§ظ„ظ…ط§ظ„ظٹط© - Ministry of Finance' },
  { value: 'moi', label: 'ظˆط²ط§ط±ط© ط§ظ„ط¯ط§ط®ظ„ظٹط© - Ministry of Interior' },
  { value: 'mod', label: 'ظˆط²ط§ط±ط© ط§ظ„ط¯ظپط§ط¹ - Ministry of Defense' },
  { value: 'sama', label: 'ط§ظ„ط¨ظ†ظƒ ط§ظ„ظ…ط±ظƒط²ظٹ ط§ظ„ط³ط¹ظˆط¯ظٹ - SAMA' },
  { value: 'cma', label: 'ظ‡ظٹط¦ط© ط§ظ„ط³ظˆظ‚ ط§ظ„ظ…ط§ظ„ظٹط© - CMA' },
  { value: 'citc', label: 'ظ‡ظٹط¦ط© ط§ظ„ط§طھطµط§ظ„ط§طھ ظˆطھظ‚ظ†ظٹط© ط§ظ„ظ…ط¹ظ„ظˆظ…ط§طھ - CITC' },
  { value: 'sfda', label: 'ظ‡ظٹط¦ط© ط§ظ„ط؛ط°ط§ط، ظˆط§ظ„ط¯ظˆط§ط، - SFDA' },
  
  // Energy & Oil
  { value: 'aramco', label: 'ط£ط±ط§ظ…ظƒظˆ ط§ظ„ط³ط¹ظˆط¯ظٹط© - Saudi Aramco' },
  { value: 'sabic', label: 'ط³ط§ط¨ظƒ - SABIC' },
  { value: 'maaden', label: 'ظ…ط¹ط§ط¯ظ† - Maaden' },
  { value: 'sadara', label: 'طµط¯ط§ط±ط© ظ„ظ„ظƒظٹظ…ظٹط§ط¦ظٹط§طھ - Sadara Chemical Company' },
  { value: 'swcc', label: 'ط´ط±ظƒط© ط§ظ„ظ…ظٹط§ظ‡ ط§ظ„ظˆط·ظ†ظٹط© - SWCC' },
  { value: 'sec', label: 'ط§ظ„ط´ط±ظƒط© ط§ظ„ط³ط¹ظˆط¯ظٹط© ظ„ظ„ظƒظ‡ط±ط¨ط§ط، - SEC' },
  { value: 'acwa_power', label: 'ط£ظƒظˆط§ ط¨ط§ظˆط± - ACWA Power' },
  { value: 'luberef', label: 'ظ„ظˆط¨ط±ظٹظپ - Luberef' },
  
  // Banking & Finance - Government
  { value: 'sidf', label: 'طµظ†ط¯ظˆظ‚ ط§ظ„طھظ†ظ…ظٹط© ط§ظ„طµظ†ط§ط¹ظٹط© - SIDF' },
  { value: 'pif', label: 'طµظ†ط¯ظˆظ‚ ط§ظ„ط§ط³طھط«ظ…ط§ط±ط§طھ ط§ظ„ط¹ط§ظ…ط© - PIF' },
  { value: 'kafalah', label: 'ط¨ط±ظ†ط§ظ…ط¬ ظƒظپط§ظ„ط© - Kafalah Program' },
  { value: 'redf', label: 'طµظ†ط¯ظˆظ‚ ط§ظ„طھظ†ظ…ظٹط© ط§ظ„ط±ظٹظپظٹط© - REDF' },
  
  // Banking & Finance - Private
  { value: 'rajhi_bank', label: 'ظ…طµط±ظپ ط§ظ„ط±ط§ط¬ط­ظٹ - Al Rajhi Bank' },
  { value: 'ncb', label: 'ط§ظ„ط¨ظ†ظƒ ط§ظ„ط£ظ‡ظ„ظٹ ط§ظ„طھط¬ط§ط±ظٹ - NCB' },
  { value: 'riyad_bank', label: 'ط¨ظ†ظƒ ط§ظ„ط±ظٹط§ط¶ - Riyad Bank' },
  { value: 'samba', label: 'ط³ط§ظ…ط¨ط§ - Samba Financial Group' },
  { value: 'alinma_bank', label: 'ط¨ظ†ظƒ ط§ظ„ط¥ظ†ظ…ط§ط، - Alinma Bank' },
  { value: 'fransi_bank', label: 'ط§ظ„ط¨ظ†ظƒ ط§ظ„ط³ط¹ظˆط¯ظٹ ط§ظ„ظپط±ظ†ط³ظٹ - Banque Saudi Fransi' },
  { value: 'abb_bank', label: 'ط§ظ„ط¨ظ†ظƒ ط§ظ„ط¹ط±ط¨ظٹ ط§ظ„ظˆط·ظ†ظٹ - Arab National Bank' },
  { value: 'saab_bank', label: 'ط§ظ„ط¨ظ†ظƒ ط§ظ„ط³ط¹ظˆط¯ظٹ ط§ظ„ط¨ط±ظٹط·ط§ظ†ظٹ - SAAB' },
  { value: 'jazira_bank', label: 'ط¨ظ†ظƒ ط§ظ„ط¬ط²ظٹط±ط© - Bank AlJazira' },
  { value: 'albilad_bank', label: 'ط¨ظ†ظƒ ط§ظ„ط¨ظ„ط§ط¯ - Albilad Bank' },
  
  // Telecommunications & Technology
  { value: 'stc', label: 'ط§ظ„ط§طھطµط§ظ„ط§طھ ط§ظ„ط³ط¹ظˆط¯ظٹط© - STC' },
  { value: 'mobily', label: 'ظ…ظˆط¨ط§ظٹظ„ظٹ - Mobily' },
  { value: 'zain_sa', label: 'ط²ظٹظ† ط§ظ„ط³ط¹ظˆط¯ظٹط© - Zain Saudi Arabia' },
  { value: 'elm', label: 'ط´ط±ظƒط© ط¹ظ„ظ… - Elm Company' },
  { value: 'solutions_by_stc', label: 'ط§ظ„ط­ظ„ظˆظ„ ظ…ظ† stc - Solutions by stc' },
  { value: 'saudi_post', label: 'ط§ظ„ط¨ط±ظٹط¯ ط§ظ„ط³ط¹ظˆط¯ظٹ - Saudi Post' },
  { value: 'misk', label: 'ظ…ط¤ط³ط³ط© ظ…ط³ظƒ ط§ظ„ط®ظٹط±ظٹط© - Misk Foundation' },
  
  // Construction & Real Estate
  { value: 'binladin', label: 'ظ…ط¬ظ…ظˆط¹ط© ط¨ظ† ظ„ط§ط¯ظ† - Binladin Group' },
  { value: 'aecom', label: 'ط¥ظٹظƒظˆظ… ط§ظ„ط´ط±ظ‚ ط§ظ„ط£ظˆط³ط· - AECOM Middle East' },
  { value: 'dar_al_riyadh', label: 'ط¯ط§ط± ط§ظ„ط±ظٹط§ط¶ - Dar Al Riyadh' },
  { value: 'emaar_ec', label: 'ط¥ط¹ظ…ط§ط± ط§ظ„ظ…ط¯ظٹظ†ط© ط§ظ„ط§ظ‚طھطµط§ط¯ظٹط© - Emaar EC' },
  { value: 'rcjy', label: 'ط´ط±ظƒط© ط±ط¤ظˆظ… ط§ظ„ظ‚ط§ط¨ط¶ط© - RCJY' },
  { value: 'nesma', label: 'ط´ط±ظƒط© ظ†ط³ظ…ط§ - Nesma Company' },
  { value: 'al_muhaidib', label: 'ظ…ط¬ظ…ظˆط¹ط© ط§ظ„ظ…ط­ظٹط¯ط¨ - Al Muhaidib Group' },
  
  // Healthcare
  { value: 'sgh', label: 'ط§ظ„ظ…ط¬ظ…ظˆط¹ط© ط§ظ„ط³ط¹ظˆط¯ظٹط© ظ„ظ„ط®ط¯ظ…ط§طھ ط§ظ„طµط­ظٹط© - Saudi German Hospital' },
  { value: 'nmc_healthcare', label: 'ط¥ظ† ط¥ظ… ط³ظٹ ظ„ظ„ط±ط¹ط§ظٹط© ط§ظ„طµط­ظٹط© - NMC Healthcare' },
  { value: 'mouwasat', label: 'ط§ظ„ظ…ظˆط§ط³ط§ط© - Mouwasat Medical Services' },
  { value: 'dallah', label: 'ظ…ط¬ظ…ظˆط¹ط© ط¯ظ„ظ‡ ط§ظ„طµط­ظٹط© - Dallah Healthcare' },
  { value: 'sulaiman_alhabib', label: 'ظ…ط¬ظ…ظˆط¹ط© ط¯. ط³ظ„ظٹظ…ط§ظ† ط§ظ„ط­ط¨ظٹط¨ - Dr. Sulaiman Al Habib Group' },
  
  // Airlines & Transportation
  { value: 'saudia', label: 'ط§ظ„ط®ط·ظˆط· ط§ظ„ط³ط¹ظˆط¯ظٹط© - Saudia' },
  { value: 'flynas', label: 'ط·ظٹط±ط§ظ† ظ†ط§ط³ - Flynas' },
  { value: 'flyadeal', label: 'ظپظ„ط§ظٹ ط£ط¯ظٹظ„ - Flyadeal' },
  { value: 'gaca', label: 'ط§ظ„ظ‡ظٹط¦ط© ط§ظ„ط¹ط§ظ…ط© ظ„ظ„ط·ظٹط±ط§ظ† ط§ظ„ظ…ط¯ظ†ظٹ - GACA' },
  { value: 'saptco', label: 'ط´ط±ظƒط© ط§ظ„ظ†ظ‚ظ„ ط§ظ„ط¬ظ…ط§ط¹ظٹ - SAPTCO' },
  
  // Retail & Consumer
  { value: 'almarai', label: 'ط§ظ„ظ…ط±ط§ط¹ظٹ - Almarai' },
  { value: 'savola', label: 'ظ…ط¬ظ…ظˆط¹ط© طµط§ظپظˆظ„ط§ - Savola Group' },
  { value: 'jarir', label: 'ظ…ظƒطھط¨ط© ط¬ط±ظٹط± - Jarir Bookstore' },
  { value: 'extra', label: 'ط§ظƒط³طھط±ط§ - eXtra' },
  { value: 'panda', label: 'ط¨ظ†ط¯ظ‡ - Panda' },
  { value: 'carrefour_sa', label: 'ظƒط§ط±ظپظˆط± ط§ظ„ط³ط¹ظˆط¯ظٹط© - Carrefour Saudi Arabia' },
  { value: 'danube', label: 'ط§ظ„ط¯ط§ظ†ظˆط¨ - Danube' },
  
  // Charitable Organizations
  { value: 'king_salman_relief', label: 'ظ…ط±ظƒط² ط§ظ„ظ…ظ„ظƒ ط³ظ„ظ…ط§ظ† ظ„ظ„ط¥ط؛ط§ط«ط© - King Salman Humanitarian Aid' },
  { value: 'red_crescent', label: 'ط§ظ„ظ‡ظ„ط§ظ„ ط§ظ„ط£ط­ظ…ط± ط§ظ„ط³ط¹ظˆط¯ظٹ - Saudi Red Crescent' },
  { value: 'ehsan_platform', label: 'ظ…ظ†طµط© ط¥ط­ط³ط§ظ† - Ehsan Platform' },
  { value: 'alwaleed_foundation', label: 'ظ…ط¤ط³ط³ط© ط§ظ„ظˆظ„ظٹط¯ ط§ظ„ط®ظٹط±ظٹط© - Alwaleed Philanthropies' },
  { value: 'al_bir_society', label: 'ط¬ظ…ط¹ظٹط© ط§ظ„ط¨ط± ط§ظ„ط®ظٹط±ظٹط© - Al Bir Charitable Society' },
  { value: 'charitable_foundation', label: 'ظ…ط¤ط³ط³ط© ط®ظٹط±ظٹط© ط£ط®ط±ظ‰ - Other Charitable Foundation' },
  
  // Mega Projects
  { value: 'neom', label: 'ظ†ظٹظˆظ… - NEOM' },
  { value: 'red_sea_global', label: 'ط§ظ„ط¨ط­ط± ط§ظ„ط£ط­ظ…ط± ط§ظ„ط¹ط§ظ„ظ…ظٹط© - Red Sea Global' },
  { value: 'qiddiya', label: 'ط§ظ„ظ‚ط¯ظٹط© - Qiddiya' },
  { value: 'alula', label: 'ط§ظ„ط¹ظ„ط§ - AlUla' },
  { value: 'diriyah_gate', label: 'ط¨ظˆط§ط¨ط© ط§ظ„ط¯ط±ط¹ظٹط© - Diriyah Gate' },
  { value: 'amaala', label: 'ط£ظ…ط§ظ„ط§ - AMAALA' },
  
  // Government Entities & Programs
  { value: 'monsha_at', label: 'ظ…ظ†ط´ط¢طھ - Monsha\'at' },
  { value: 'hrdf', label: 'طµظ†ط¯ظˆظ‚ طھظ†ظ…ظٹط© ط§ظ„ظ…ظˆط§ط±ط¯ ط§ظ„ط¨ط´ط±ظٹط© - HRDF' },
  { value: 'vision_2030', label: 'ط±ط¤ظٹط© ط§ظ„ط³ط¹ظˆط¯ظٹط© 2030 - Saudi Vision 2030' },
  { value: 'ntp', label: 'ط¨ط±ظ†ط§ظ…ط¬ ط§ظ„طھط­ظˆظ„ ط§ظ„ظˆط·ظ†ظٹ - NTP' },
  { value: 'digital_gov', label: 'ظ‡ظٹط¦ط© ط§ظ„ط­ظƒظˆظ…ط© ط§ظ„ط±ظ‚ظ…ظٹط© - DGA' },
  { value: 'ncdc', label: 'ط§ظ„ظ…ط±ظƒط² ط§ظ„ظˆط·ظ†ظٹ ظ„ظ„طھط·ظˆظٹط± ط§ظ„ط±ظ‚ظ…ظٹ - NCDC' },
  
  // Other Organizations
  { value: 'other_government', label: 'ط¬ظ‡ط© ط­ظƒظˆظ…ظٹط© ط£ط®ط±ظ‰ - Other Government Entity' },
  { value: 'other_private', label: 'ط´ط±ظƒط© ط®ط§طµط© ط£ط®ط±ظ‰ - Other Private Company' },
  { value: 'other_charity', label: 'ط¬ظ…ط¹ظٹط© ط®ظٹط±ظٹط© ط£ط®ط±ظ‰ - Other Charitable Organization' },
];

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [, setLocation] = useLocation();
  const { user, loginMutation, registerMutation } = useAuth();
  const { t, currentLanguage } = useTranslation();
  
  // ط§ط³طھط®ط±ط§ط¬ ظ†ظˆط¹ ط§ظ„ط¯ظˆط± ظ…ظ† URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const selectedRole = urlParams.get('role') || 'student';

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      setLocation('/dashboard');
    }
  }, [user, setLocation]);

  const loginForm = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const registerForm = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: '',
      password: '',
      name: '',
      email: '',
      university: '',
    },
  });

  const onLoginSubmit = (data: z.infer<typeof loginSchema>) => {
    // SECURITY: Never log passwords - only log safe debugging info
    if (process.env.NODE_ENV === 'development') {
      console.log('Login attempt for username:', data.username);
    }
    loginMutation.mutate(data, {
      onSuccess: (userData) => {
        if (process.env.NODE_ENV === 'development') {
          console.log('Login successful, user data:', userData);
        }
        // ط§ظ†طھط¸ط§ط± ظ‚طµظٹط± ظ„ظ„طھط£ظƒط¯ ظ…ظ† طھط­ط¯ظٹط« ط­ط§ظ„ط© ط§ظ„ظ…ط³طھط®ط¯ظ…
        setTimeout(() => {
          setLocation('/dashboard');
        }, 100);
      },
      onError: (error) => {
        if (process.env.NODE_ENV === 'development') {
          console.error('Login failed:', error.message);
        }
      }
    });
  };

  const onRegisterSubmit = (data: z.infer<typeof registerSchema>) => {
    // SECURITY: Never log passwords - only log safe debugging info
    if (process.env.NODE_ENV === 'development') {
      console.log('Registration attempt for username:', data.username, 'email:', data.email);
    }
    registerMutation.mutate(data, {
      onSuccess: (userData) => {
        if (process.env.NODE_ENV === 'development') {
          console.log('Registration successful, user data:', userData);
        }
        // ط§ظ†طھط¸ط§ط± ظ‚طµظٹط± ظ„ظ„طھط£ظƒط¯ ظ…ظ† طھط­ط¯ظٹط« ط­ط§ظ„ط© ط§ظ„ظ…ط³طھط®ط¯ظ…
        setTimeout(() => {
          setLocation('/dashboard');
        }, 100);
      },
      onError: (error) => {
        if (process.env.NODE_ENV === 'development') {
          console.error('Registration failed:', error.message);
        }
      }
    });
  };

  return (
    <div 
      className="min-h-screen flex relative"
      style={{
        backgroundImage: `url(${authBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Language Switcher - Top Right */}
      <div className="absolute top-4 right-4 z-20">
        <LanguageSwitcher />
      </div>

      {/* Center Content */}
      <div className="flex-1 flex items-center justify-center px-4 relative z-10">
        <div className="w-full max-w-lg">
          <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-0">
            <CardHeader className="text-center pb-4">
              {/* Back to Role Selection */}
              <div className="flex justify-start mb-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLocation('/')}
                  className="text-gray-600 hover:text-gray-800"
                  data-testid="button-back-to-role"
                >
                  â†گ {currentLanguage.code === 'ar' ? 'ط§ظ„ط¹ظˆط¯ط© ظ„ط§ط®طھظٹط§ط± ظ†ظˆط¹ ط§ظ„ط­ط³ط§ط¨' : 'Back to Account Type'}
                </Button>
              </div>
              
              {/* Logo and Branding */}
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                    <HandHeart className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <h1 className="text-xl font-bold text-teal-600">ط§ظ„ظ…ظ†طµط© ط§ظ„ظˆط·ظ†ظٹط©</h1>
                    <p className="text-sm text-teal-500">ظ„ظ„ط¹ظ…ظ„ ط§ظ„طھط·ظˆط¹ظٹ</p>
                  </div>
                </div>
                <div className="w-px h-12 bg-gray-300 mx-2" />
                <div className="text-left">
                  <h1 className="text-xl font-bold text-teal-600">VolunteerLink</h1>
                  <p className="text-sm text-teal-500">National Platform</p>
                </div>
              </div>
              
              {/* Role Indicator */}
              <div className="mb-4 p-3 bg-teal-50 rounded-lg border border-teal-100">
                <p className="text-sm text-teal-700">
                  {selectedRole === 'student' 
                    ? (currentLanguage.code === 'ar' ? 'طھط³ط¬ظٹظ„ ط§ظ„ط¯ط®ظˆظ„ ظƒط·ط§ظ„ط¨' : 'Login as Student')
                    : (currentLanguage.code === 'ar' ? 'طھط³ط¬ظٹظ„ ط§ظ„ط¯ط®ظˆظ„ ظ„ظ„ط¥ط¯ط§ط±ط©' : 'Login as Admin')
                  }
                </p>
              </div>
              
              <CardDescription className="text-gray-600">
                {isLogin ? t('auth.welcome') : t('auth.createAccount')}
              </CardDescription>
            </CardHeader>

            <CardContent>
              {isLogin ? (
                <Form {...loginForm}>
                  <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-6">
                    <div className="space-y-2">
                      <Label>{t('auth.username')}</Label>
                      <input
                        {...loginForm.register('username')}
                        placeholder={t('auth.username')}
                        data-testid="input-username"
                        autoComplete="username"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      />
                      {loginForm.formState.errors.username && (
                        <p className="text-sm text-destructive">
                          {loginForm.formState.errors.username.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>{t('auth.password')}</Label>
                      <input
                        {...loginForm.register('password')}
                        type="password"
                        placeholder={t('auth.password')}
                        data-testid="input-password"
                        autoComplete="current-password"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      />
                      {loginForm.formState.errors.password && (
                        <p className="text-sm text-destructive">
                          {loginForm.formState.errors.password.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Button
                        className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-medium py-3 rounded-lg shadow-lg"
                        data-testid="button-demo-volunteer"
                        type="button"
                        onClick={() => onLoginSubmit({ username: "demo_volunteer", password: "demo123" })}
                      >
                        دخول كمتطوع / Demo Volunteer
                      </Button>
                      <Button
                        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-3 rounded-lg shadow-lg"
                        data-testid="button-demo-org"
                        type="button"
                        onClick={() => onLoginSubmit({ username: "demo_org", password: "demo123" })}
                      >
                        دخول كمنظمة / Demo Organization
                      </Button>
                      <Button
                        className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-medium py-3 rounded-lg shadow-lg"
                        data-testid="button-demo-admin"
                        type="button"
                        onClick={() => onLoginSubmit({ username: "demo_admin", password: "demo123" })}
                      >
                        دخول كمدير / Demo Admin
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full text-gray-600 hover:text-gray-800"
                        data-testid="button-reset-demo"
                        type="button"
                        onClick={() => { localStorage.removeItem("goalgetter_demo_state"); localStorage.removeItem("demo_user"); window.location.reload(); }}
                      >
                        إعادة تعيين / Reset Demo
                      </Button>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-medium py-3 rounded-lg shadow-lg"
                      disabled={loginMutation.isPending}
                      data-testid="button-login"
                    >
                      {loginMutation.isPending && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      {currentLanguage.code === 'ar' ? 'ط§ظ„ط¯ط®ظˆظ„' : 'Login'}
                    </Button>
                  </form>
                </Form>
              ) : (
                <Form {...registerForm}>
                  <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                    <div className="space-y-2">
                      <Label>{t('auth.username')}</Label>
                      <input
                        {...registerForm.register('username')}
                        placeholder={t('auth.username')}
                        data-testid="input-register-username"
                        autoComplete="username"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      />
                      {registerForm.formState.errors.username && (
                        <p className="text-sm text-destructive">
                          {registerForm.formState.errors.username.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>{t('auth.password')}</Label>
                      <input
                        {...registerForm.register('password')}
                        type="password"
                        placeholder={t('auth.password')}
                        data-testid="input-register-password"
                        autoComplete="new-password"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      />
                      {registerForm.formState.errors.password && (
                        <p className="text-sm text-destructive">
                          {registerForm.formState.errors.password.message}
                        </p>
                      )}
                    </div>

                    <FormField
                      control={registerForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('form.name')}</FormLabel>
                          <Input 
                            {...field} 
                            placeholder={t('form.name')}
                            data-testid="input-register-name"
                          />
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={registerForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('form.email')}</FormLabel>
                          <Input 
                            {...field} 
                            type="email"
                            placeholder={t('form.email')}
                            data-testid="input-register-email"
                          />
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={registerForm.control}
                      name="university"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            {selectedRole === 'admin' 
                              ? (currentLanguage.code === 'ar' ? 'ط§ظ„ط´ط±ظƒط© / ط§ظ„ظ…ط¤ط³ط³ط©' : 'Company / Organization')
                              : (currentLanguage.code === 'ar' ? 'ط§ظ„ط¬ط§ظ…ط¹ط© / ط§ظ„ظ…ط¤ط³ط³ط© ط§ظ„طھط¹ظ„ظٹظ…ظٹط©' : 'University / Educational Institution')
                            }
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger data-testid="select-university">
                              <SelectValue placeholder={
                                selectedRole === 'admin' 
                                  ? (currentLanguage.code === 'ar' ? 'ط§ط®طھط± ط´ط±ظƒطھظƒ' : 'Select your company')
                                  : (currentLanguage.code === 'ar' ? 'ط§ط®طھط± ط¬ط§ظ…ط¹طھظƒ' : 'Select your university')
                              } />
                            </SelectTrigger>
                            <SelectContent className="max-h-60">
                              {(selectedRole === 'admin' ? saudiCompanies : saudiUniversities).map((organization) => (
                                <SelectItem key={organization.value} value={organization.value}>
                                  {organization.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />


                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-medium py-3 rounded-lg shadow-lg"
                      disabled={registerMutation.isPending}
                      data-testid="button-register"
                    >
                      {registerMutation.isPending && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      {currentLanguage.code === 'ar' ? 'طھط³ط¬ظٹظ„ ط­ط³ط§ط¨ ط¬ط¯ظٹط¯' : 'Create Account'}
                    </Button>
                  </form>
                </Form>
              )}

              <div className="mt-6 text-center">
                <Button
                  variant="link"
                  onClick={() => setIsLogin(!isLogin)}
                  data-testid="button-switch-auth-mode"
                >
                  {isLogin ? t('auth.switchToRegister') : t('auth.switchToLogin')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

    </div>
  );
}
