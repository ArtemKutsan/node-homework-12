import { ObjectId } from 'mongodb';
import { database } from '#db/index.js';

async function create(req, res) {
  try {
    const product = {
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
    };

    const result = await database.collection('products').insertOne(product);

    return res.status(201).json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function getAll(_req, res) {
  try {
    const products = await database.collection('products').find().toArray();
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function getById(req, res) {
  try {
    const product = await database.collection('products').findOne({
      _id: new ObjectId(req.params.id),
    });

    if (!product) {
      return res.status(404).json({ error: 'Продукт не найден' });
    }

    return res.json(product);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function update(req, res) {
  try {
    const product = await database.collection('products').findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      {
        $set: {
          name: req.body.name,
          price: req.body.price,
          description: req.body.description,
        },
      },
      { returnDocument: 'after' },
    );

    if (!product) {
      return res.status(404).json({ error: 'Продукт не найден' });
    }

    return res.json(product);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function remove(req, res) {
  try {
    const product = await database.collection('products').findOneAndDelete({
      _id: new ObjectId(req.params.id),
    });

    if (!product) {
      return res.status(404).json({ error: 'Продукт не найден' });
    }

    return res.json({ message: 'Продукт удалён' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

export { create, getAll, getById, remove, update };
