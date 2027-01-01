import { validateCin } from '../utils/validateCin.js';
import { lookupCompany, lookupCompanyByName } from '../services/lookup.service.js';

export async function getCompanyByCin(req, res, next) {
  try {
    const validation = validateCin(req.params.cin);
    if (!validation.valid) return res.status(400).json({ message: 'Invalid CIN format.', cin: validation.cin });
    const result = await lookupCompany(validation);
    return res.status(result.status).json(result.body);
  } catch (error) { return next(error); }
}

export async function getCompanyByName(req, res, next) {
  try {
    const name = String(req.query.name ?? '').trim();
    if (name.length < 2 || name.length > 120) {
      return res.status(400).json({ message: 'Enter a company name between 2 and 120 characters.' });
    }
    const result = await lookupCompanyByName(name);
    return res.status(result.status).json(result.body);
  } catch (error) { return next(error); }
}
