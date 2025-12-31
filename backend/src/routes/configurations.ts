import { Router, Request, Response } from 'express';
import Configuration from '../models/Configuration';

const router = Router();


router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const configuration = await Configuration.findOne({ configurationId: id });

    if (!configuration) {
      return res.status(404).json({ error: 'Configuration not found' });
    }

    res.json(configuration.data);
  } catch (error) {
    console.error('Error fetching configuration:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { remark } = req.body;

    if (remark === undefined) {
      return res.status(400).json({ error: 'remark field is required' });
    }

    const configuration = await Configuration.findOneAndUpdate(
      { configurationId: id },
      { remark: remark },
      { new: true, upsert: false }
    );

    if (!configuration) {
      return res.status(404).json({ error: 'Configuration not found' });
    }

    res.json({ message: 'success' });
  } catch (error) {
    console.error('Error updating configuration:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

