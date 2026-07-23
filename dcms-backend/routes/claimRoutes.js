const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const Claim = require('../models/Claim');

// 1. Get All Claims with Search & Filtering
router.get('/', async (req, res) => {
  try {
    const { search, status, branch } = req.query;
    let whereClause = {};

    // Filter by Status
    if (status && status !== 'ALL') {
      whereClause.status = status;
    }

    // Filter by Branch
    if (branch && branch !== 'ALL') {
      whereClause.branch = branch;
    }

    // Search by ID, Policy, or Claimant
    if (search) {
      whereClause[Op.or] = [
        { id: { [Op.iLike]: `%${search}%` } },
        { policyNo: { [Op.iLike]: `%${search}%` } },
        { claimantName: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const claims = await Claim.findAll({
      where: whereClause,
      order: [['createdAt', 'DESC']]
    });

    res.json(claims);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Get Top Cards Aggregated Stats
router.get('/stats', async (req, res) => {
  try {
    const total = await Claim.count();
    const pending = await Claim.count({ where: { status: 'PENDING_JV' } });
    const approved = await Claim.count({ where: { status: 'APPROVED' } });
    const rejected = await Claim.count({ where: { status: 'REJECTED' } });

    res.json({ total, pending, approved, rejected });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Create New Claim Intimation
router.post('/', async (req, res) => {
  try {
    const newClaim = await Claim.create(req.body);
    res.status(201).json(newClaim);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;